// Feed only an explicitly selected file to an offline graph. Keep the file, PCM and
// spectra inside the disposable browser. Only aggregate measurements leave the page.
export async function measureClip({call, navigate, run}, page, file) {
  // No browser idle animation, permission UI or settings restore during replay.
  await call('Page.addScriptToEvaluateOnNewDocument', {source:'window.__frameWeShimInstalled = true;'});
  await navigate(page);
  const {result} = await call('Runtime.evaluate', {
    expression: `window.clipInput = Object.assign(document.createElement('input'), {type:'file'})`
  });
  await call('DOM.setFileInputFiles', {objectId:result.objectId, files:[file]});
  return run(async () => {
    const rate = 48000, hop = 768, ms = 1000 * hop / rate;
    const decoder = new OfflineAudioContext(2, 1, rate);
    const buffer = await decoder.decodeAudioData(await clipInput.files[0].arrayBuffer());
    const frames = Math.floor(Math.min(buffer.length, 5 * rate) / hop);
    check(frames >= 2, 'Select a longer audio clip (at least 32 ms).');
    const ctx = new OfflineAudioContext(2, frames * hop + 128, rate);
    const node = ctx.createBufferSource();
    node.buffer = buffer;
    const state = analyseSource(ctx, node);
    for (const analyser of state.analysers) analyser.connect(ctx.destination);
    node.start();
    const spectra = new Float32Array(frames * 128);
    let waiting = ctx.suspend(hop / rate);
    const rendered = ctx.startRendering();
    for (let i = 0; i < frames; i++) {
      await waiting;
      readSpectrum(state);
      spectra.set(state.bands, i * 128);
      if (i + 1 < frames) waiting = ctx.suspend((i + 2) * hop / rate);
      await ctx.resume();
    }
    await rendered;
    change('transition', 0); change('quality', 3); change('simResolution', 0);
    change('bloomEnable', false); change('sunRaysEnable', false); change('randomSplats', false);
    tick(ms);
    const pixel = new Uint8Array(4);
    const image = new Uint8Array(canvas.width * canvas.height * 4);
    const previous = new Uint8Array(image.length);
    function replay(mode, path, effects) {
      change('responseMode', mode); change('detector', 1); change('path', path);
      change('routing', effects); change('route0_enabled', effects); change('colorDrive', effects ? 60 : 0);
      change('tracers', effects ? 1 : 0); change('echo', effects ? 300 : 0);
      for (const pair of [dye, velocity, pressure]) for (const target of [pair.read, pair.write]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      resetAudio();
      seed = 48271; flowTime = beat = surface = 0;
      const start = eventId, times = [];
      let active = 0, motion = 0, samples = 0, saturated = 0;
      previous.fill(0);
      for (let i = 0; i < frames; i++) {
        testNow += ms;
        onSpectrum(spectra.subarray(i * 128, (i + 1) * 128), state.edges);
        const before = realTime();
        tick(0);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        times.push(realTime() - before);
        if (channels.some(c => c.envelopes.some(e => e.follower > .025))) active++;
        if ((i + 1) % 8 && i !== frames - 1) continue;
        gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, image);
        for (let j = 0; j < image.length; j += 4) {
          for (let k = j; k < j + 3; k++) motion += Math.abs(image[k] - previous[k]);
          if (image[j] === 255 && image[j+1] === 255 && image[j+2] === 255) saturated++;
        }
        previous.set(image);
        samples++;
      }
      check(!gl.getError() && !gl.isContextLost(), 'Graphics failure during clip replay');
      times.sort((a,b) => a-b);
      const pixels = samples * image.length / 4;
      return {response:properties.responseMode.options[mode].label, path:mode ? paths[path] : null,
        modulationAndColor:effects, tracers:!!particles, echo:!!historyField,
        events:mode === 1 ? null : eventId - start, flowActiveFraction:mode ? active / frames : null,
        meanRgbChange:motion / (pixels * 3), whiteFraction:saturated / pixels,
        synchronizedP95Ms:times[Math.ceil(frames * .95) - 1]};
    }
    return {durationMs:frames * ms, frameMs:ms, canvas:[canvas.width,canvas.height],
      cases:[replay(0,0,false), replay(1,0,false), ...paths.map((_,i) => replay(2,i,false)), replay(2,0,true)]};
  });
}
