// A fresh, offline Chromium target. Only the settings restart reuses a test profile.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

export async function withBrowser({ executable, profile, images, systemAudio = false }, callback) {
  const child = spawn(executable, [...(systemAudio ? [] : ['--headless=new']), '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=0', '--disable-background-networking', '--disable-sync',
    '--disable-extensions', '--user-data-dir=' + profile, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const exited = new Promise(resolve => child.once('close', resolve));
  const timeout = setTimeout(() => child.kill(), 90000);
  const interrupt = () => child.kill();
  if (systemAudio) {
    process.once('SIGINT', interrupt);
    process.once('SIGTERM', interrupt);
  }
  let ws;
  try {
    await once(child, 'spawn');
    const lines = createInterface({ input: child.stderr });
    const endpoint = await new Promise((resolve, reject) => {
      lines.on('line', line => {
        const match = line.match(/DevTools listening on (ws:\/\/\S+)/);
        if (match) resolve(match[1]);
      });
      lines.once('close', () => reject(Error('No local debugging endpoint')));
    });
    ws = new WebSocket(endpoint);
    await once(ws, 'open');
    const pending = new Map(), errors = [];
    let id = 0, sessionId, loaded, download;
    ws.onclose = () => {
      const error = Error('Browser disconnected or timed out');
      for (const request of pending.values()) request.reject(error);
      loaded?.reject(error);
      download?.reject(error);
    };
    ws.onmessage = ({ data }) => {
      const msg = JSON.parse(data);
      if (msg.id) {
        const request = pending.get(msg.id);
        if (!request) return;
        pending.delete(msg.id);
        if (msg.error) request.reject(Error(msg.error.message));
        else request.resolve(msg.result);
      } else if (msg.method === 'Browser.downloadProgress') {
        if (msg.params.state === 'completed') download?.resolve();
        if (msg.params.state === 'canceled') download?.reject(Error('Settings export canceled'));
      } else if (msg.sessionId === sessionId && msg.method === 'Page.loadEventFired') loaded?.resolve();
      else if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text);
      else if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type))
        errors.push(msg.params.args.map(a => a.value ?? a.description).join(' '));
    };
    const call = (method, params = {}) => new Promise((resolve, reject) => {
      if (ws.readyState !== 1) throw Error('Browser disconnected');
      pending.set(++id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
    const run = async (fn, ...args) => {
      const expression = `(${fn})(${args.map(a => JSON.stringify(a)).join(',')})`;
      const { result, exceptionDetails } = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      assert.deepEqual(errors, []);
      return result.value;
    };
    const navigate = async url => {
      loaded = Promise.withResolvers();
      await Promise.all([call('Page.navigate', { url: url.href }), loaded.promise]);
      loaded = null;
      assert.equal(await run(() => window.fluidReady), true, 'Fluidly did not start');
    };
    const viewport = (width, height, mobile = false) => call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    const screenshot = async name => {
      if (!images) return;
      const { data } = await call('Page.captureScreenshot', { format: 'png' });
      await writeFile(join(images, name + '.png'), Buffer.from(data, 'base64'));
    };
    const click = async selector => {
      const point = await run(s => {
        const el = document.querySelector(s);
        el.scrollIntoView({ block: 'nearest' });
        const { x, y, width, height } = el.getBoundingClientRect();
        if (!width || !height) throw Error('Hidden control ' + s);
        return { x: x + width / 2, y: y + height / 2 };
      }, selector);
      for (const type of ['mousePressed', 'mouseReleased'])
        await call('Input.dispatchMouseEvent', { ...point, type, button: 'left', clickCount: 1 });
    };
    const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
    ({ sessionId } = await call('Target.attachToTarget', { targetId, flatten: true }));
    await call('Page.enable');
    // A reduced-motion desktop should not silently change the reference replay.
    if (!systemAudio)
      await call('Emulation.setEmulatedMedia', { features:[{name:'prefers-reduced-motion',value:'no-preference'}] });
    await call('Runtime.enable');
    await call('Network.enable');
    await call('Network.setBlockedURLs', { urls: ['http://*', 'https://*'] });
    await call('Browser.setPermission', { permission: { name: 'microphone' }, setting: 'denied' });
    const exportFile = async () => {
      await call('Browser.setDownloadBehavior', { behavior:'allow', downloadPath:profile, eventsEnabled:true });
      download = Promise.withResolvers();
      try {
        await Promise.all([click('#exportSettings'), download.promise]);
        return join(profile, 'fluidly-settings.json');
      } finally {
        download = null;
      }
    };
    await callback({ call, run, navigate, viewport, screenshot, click, exportFile });
    assert.deepEqual(errors, []);
  } finally {
    if (ws?.readyState === 1) {
      ws.send(JSON.stringify({id:999999,method:'Browser.close'}));
      ws.close();
    } else child.kill();
    await exited;
    clearTimeout(timeout);
    if (systemAudio) {
      process.off('SIGINT', interrupt);
      process.off('SIGTERM', interrupt);
    }
  }
}
