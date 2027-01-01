// Node 22+, no packages. See --help for categories and CI output.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { constants, statSync } from 'node:fs';
import { access, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { withBrowser } from './browser.mjs';
import { measureClip } from './clip.mjs';
import { explainPhase, listeningGuide, measureSystemAudio, observeSystemAudio, preparePhase } from './live.mjs';

const archive = new URL('../archive/Fluidlyv0.8.0.html', import.meta.url);
let page;

async function ui({ viewport, navigate, click, run, screenshot }) {
  await viewport(900, 690);
  await navigate(page);
  await click('#adjust');
  await click('[aria-controls="motion"]');
  await click('#useHybrid');
  assert.equal(await run(() => byId('option-responseMode').value), '2');
  await screenshot('motion-desktop');
  await click('#routes > summary');
  await click('#option-routing');
  await click('#route0 summary');
  await click('#option-route0_enabled');
  await viewport(360, 720, true);
  await run(() => byId('route0').scrollIntoView({block:'start'}));
  await screenshot('motion-mobile');
  assert(await run(() => byId('sheets').scrollWidth <= byId('sheets').clientWidth));
  await navigate(page);
  assert(await run(() => routes[0].enabled.value && properties.routing.value && !session && !pending));
  await run(() => localStorage.clear());
}

async function enableClock({ call, viewport }) {
  await viewport(320, 180);
  // Control the frame clock separately from polling. No changes to the page on disk.
  await call('Page.addScriptToEvaluateOnNewDocument', { source: `
    let seed = 48271;
    Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    window.testNow = 1000;
    window.realTime = performance.now.bind(performance);
    performance.now = () => testNow;
    let raf = 0, frames = new Map();
    window.requestAnimationFrame = cb => { frames.set(++raf, cb); return raf; };
    window.cancelAnimationFrame = id => frames.delete(id);
    window.tick = dt => { testNow += dt; const batch = frames; frames = new Map(); for (const cb of batch.values()) cb(testNow); };
    window.check = (ok, msg) => { if (!ok) throw Error(msg); };
    window.input = (name, value) => {
      const el = document.getElementById('option-' + name);
      if (el.type === 'checkbox') el.checked = value; else el.value = value;
      el.dispatchEvent(new Event('input', {bubbles:true}));
      el.dispatchEvent(new Event('change', {bubbles:true}));
    };` });
}

async function regression({ navigate, run }) {
  assert.equal(createHash('sha256').update(await readFile(archive)).digest('hex'),
    '08cec42930df6dd84ebd2e951b938306edd8f6012361ba1d42350c1441bc514a');
  // Same inputs and seed in the release and candidate. Compare actual displayed pixels
  // within each browser, not golden snapshots that depend on the graphics driver.
  const originalPresets = () => {
    change('transition',0); change('quality',3); change('simResolution',0);
    const pixels = new Uint8Array(canvas.width*canvas.height*4);
    const frames = [], bands = new Float32Array(128);
    for (let i=0;i<8;i++) {
      change('reaction',i);
      chooseTheme(i*6);
      for (let j=0;j<8;j++) {
        bands.fill(j<5 ? .4 : 0,0,20);
        bands.fill(j<3 ? .25 : .1,20,46);
        bands.fill(j===4 ? .7 : 0,110,128);
        onSpectrum(bands); tick(1000/30);
      }
      gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
      check(gl.getError()===0 && pixels.some((v,j)=>j%4!==3 && v>0),'empty preset '+i);
      frames.push(pixels.reduce((sum,x)=>(Math.imul(sum,31)+x)>>>0,0));
    }
    return frames;
  };
  await navigate(archive);
  const expected = await run(originalPresets);
  await navigate(page);
  assert.deepEqual(await run(originalPresets),expected,'existing preset rendering changed');
  return { matchingPresetFrames: expected.length };
}

async function controls({ navigate, run }) {
  await navigate(page);
  await run(() => {
    input('profile', 1);
    input('quality', 3);
    input('simResolution', 0);
    input('bloomEnable', false);
    input('sunRaysEnable', false);
    tick(16);
    check(gl.getError() === 0, 'startup GL error');
    input('reaction', 9);
    check(properties.path.value === 1 && properties.responseMode.value === 2, 'Orrery');
    byId('storeCue').click();
    input('reaction', 12);
    chooseTheme(4); tick(50);
    byId('playCue').click();
    check(properties.path.value === 1 && properties.preset.value === 0, 'phrase return');
    byId('tapTempo').click(); tick(500); byId('tapTempo').click();
    check(properties.clock.value && properties.tempo.value === 120 && beat === 0, 'tap clock');
    input('routing', true);
    input('route0_enabled', true); input('route0_side', 1); input('route0_lag', 0);
    input('route0_depth', -90); input('route0_limit', 25);
    const s = new Float32Array(128); s.fill(1, 64, 84);
    onSpectrum(s); tick(20); check(offsets[0] === 0, 'right leaked into left');
    s.fill(1, 0, 20); onSpectrum(s); tick(20); check(offsets[0] === -.25, 'signed clamp');
    input('route0_enabled', false); tick(20); check(offsets[0] === 0, 'mute');
    input('route0_enabled', true); input('routing', false); tick(20); check(offsets[0] === 0, 'bypass');
    input('route1_source', 5); check(routes[1].target.value === 4, 'event units');
    input('route1_source', 1); check(routes[1].target.value !== 4, 'rate units');
    input('reaction', 0); input('responseMode', 2); input('detector', 1);
    s.fill(0); s[4] = 1; onSpectrum(s); const old = eventId;
    for (let i = 5; i < 16; i++) { tick(40); s.fill(0); s[i] = 1; onSpectrum(s); }
    check(eventId === old, 'held sweep retriggered');
    for (const rate of [44100,48000,96000]) {
      const edges = Uint16Array.from({length:65}, (_,i) => Math.ceil(25*640**(i/64)*2048/rate));
      for (const trim of [50,100,175]) for (const distinct of [false,true]) {
        input('trim', trim); input('distinctBass', distinct);
        const bins = edges.slice(0,20);
        s.fill(0); bins.forEach((b,i) => { if (b === bins[0]) s[i] = 1; }); onSpectrum(s,edges);
        const expected = Math.sqrt(distinct ? 1/new Set(bins).size : bins.filter(b=>b===bins[0]).length/20);
        check(Math.abs(channels[0].envelopes[0].energy - Math.min(1,expected*trim/100)) < 1e-6, 'weighted bass');
        onSpectrum(s); check(Math.abs(channels[0].envelopes[0].raw - Math.sqrt(bins.filter(b=>b===bins[0]).length/20)) < 1e-6,'host weighting changed');
      }
    }
    input('trim', 100); input('distinctBass', false);
    for (const reset of [() => { togglePause(); togglePause(); }, suspend, () => stopAudio(),
      () => { input('responseMode', 1); input('responseMode', 2); }]) {
      resetAudio(); onSpectrum(s); reset(); tick(500);
      check(!channels[0].envelopes[0].strength && lastSample === -Infinity,'stale accent');
    }
    togglePause(); const phase = flowTime;
    const ptr = pointers[0]; updatePointerDownData(ptr,-1,30,35); updatePointerMoveData(ptr,60,75);
    tick(100); check(!ptr.moved && flowTime === phase, 'paused manual input'); togglePause();
    check(!session && !pending, 'unexpected capture');
    input('reaction',8); input('diagnostics',true); toggleSettings(); selectPage('audio');
    onSpectrum(s); tick(45);
    check(byId('analysisReadout').textContent.includes('L Bass:') && !byId('readings').hidden,'missing readings');
    closeSettings();
  });
  await run(() => localStorage.clear());
}

// Exercise the live sampler with the real frame clock but no hardware or speakers.
// Remove the capture APIs before page startup, including for the refusal check.
async function liveProbe(browser) {
  const {call, navigate, run, click} = browser;
  const {identifier} = await call('Page.addScriptToEvaluateOnNewDocument', {
    source:`Object.defineProperty(navigator, 'mediaDevices', {value:undefined});`
  });
  try {
    await navigate(page);
    await assert.rejects(measureSystemAudio(browser), /System audio unavailable/);
    await assert.rejects(run(observeSystemAudio, 350), /not connected/);
    for (const [kind, modes] of [['tone'], ['silence'], ['ended'], ...listeningGuide.map((_,i) => ['tone',[i]])]) {
      await run(signal => {
        byId('adjust').addEventListener('click', () => {
          const context = new AudioContext();
          const output = context.createMediaStreamDestination();
          const tone = context.createOscillator();
          tone.frequency.value = 94;
          tone.connect(output);
          if (signal === 'tone') tone.start();
          const track = output.stream.getAudioTracks()[0];
          session = makeAnalyser(context, track);
          session.kind = 'monitor';
          window.probeTrack = track;
          if (signal === 'ended') track.stop();
        }, {once:true});
      },kind);
      await click('#adjust');
      if (kind === 'ended') {
        await assert.rejects(run(observeSystemAudio,350), /stopped or switched/);
      } else {
        const cases = modes ? await run(observeSystemAudio,350,modes) : await run(observeSystemAudio,350);
        assert.deepEqual(cases.map(row => row.response),
          modes ? modes.map(i => listeningGuide[i].name) : ['Bursts','Flow','Hybrid']);
        assert(cases.every(row => row.polls > 0 && row.frameIntervalP95Ms > 0));
        if (kind === 'tone') {
          assert(cases.every(row => row.signalPolls > 0));
          for (const row of cases) {
            if (row.response !== 'Bursts') assert(row.flowActiveFraction > 0 && row.flowActiveFraction <= 1);
            if (row.response === 'Flow') assert.equal(row.events, null);
          }
        } else assert(cases.every(row => !row.signalPolls && !row.events && !row.flowActiveFraction));
      }
      assert(await run(() => !session && !pending && probeTrack.readyState === 'ended'), 'live input not released');
    }
  } finally {
    await call('Page.removeScriptToEvaluateOnNewDocument', {identifier});
  }
}

async function audio({ navigate, run }) {
  await navigate(page);
  const results = await run(async () => {
    const rate = 48000, hop = 768;
    const probes = [[93.75, 0, 80], [1007.8125, 1, 120], [7968.75, 2, 160]];
    const rows = [];
    for (const [hz, band, bpm] of probes) {
      const period = 60 / bpm;
      const targets = [0.16, 0.16 + period, 0.16 + 2 * period];
      const duration = targets[2] + 0.65;
      const ctx = new OfflineAudioContext(2, Math.ceil(duration * rate), rate);
      const buffer = ctx.createBuffer(2, ctx.length, rate);
      const side = band % 2;
      const samples = buffer.getChannelData(side);
      for (const start of targets) {
        const first = Math.round(start * rate);
        for (let j = 0; j < 0.28 * rate; j++) {
          const envelope = Math.min(1, j / 240, (0.28 * rate - j) / 960);
          samples[first + j] = 0.22 * envelope * Math.sin(2 * Math.PI * hz * j / rate);
        }
      }
      const node = ctx.createBufferSource();
      node.buffer = buffer;
      const state = analyseSource(ctx, node);
      // The destination belongs to the offline graph, never an output device.
      for (const analyser of state.analysers) analyser.connect(ctx.destination);
      node.start();
      change('reaction',0); change('responseMode',2); change('detector',1);
      resetAudio();
      const hits = [];
      let peak = 0, leak = 0, last = 0;
      let suspended = ctx.suspend(hop / rate);
      const rendered = ctx.startRendering();
      for (let frame = hop; frame < ctx.length; frame += hop) {
        await suspended;
        testNow += hop * 1000 / rate;
        readSpectrum(state);
        const before = eventId;
        onSpectrum(state.bands, state.edges);
        const active = channels[side].envelopes;
        peak = Math.max(peak, active[band].energy);
        for (const env of channels[1-side].envelopes) leak = Math.max(leak, env.energy);
        if (eventId !== before) hits.push({ms:ctx.currentTime * 1000, expectedBand:active[band].accepted === eventId});
        last = active[band].energy;
        if (frame + hop < ctx.length) suspended = ctx.suspend((frame + hop) / rate);
        await ctx.resume();
      }
      await rendered;
      const errors = [];
      for (const target of targets) {
        const i = hits.findIndex(hit => hit.expectedBand && Math.abs(hit.ms - target*1000) < 80);
        if (i !== -1) errors.push(Math.round(hits.splice(i,1)[0].ms - target*1000));
      }
      rows.push({hz,bpm,side:side?'right':'left',peak,leak,last,expected:targets.length,
        misses:targets.length-errors.length, extras:hits.length, decisionErrorMs:errors});
    }
    return rows;
  });
  for (const row of results) {
    assert(row.peak > .05 && row.leak === 0 && row.last === 0 && !row.misses && !row.extras,
      `Unexpected offline analyzer response: ${JSON.stringify(row)}`);
  }
  return results;
}

async function motion({ navigate, run }) {
  await navigate(page);
  return run(() => {
    // Compare injected impulses before the solver; keep rendering tests separate.
    const original = splat, band = new Float32Array(128), results = [];
    let ink, momentum, draws, pathSignature;
    splat = (x,y,dx,dy,c,r) => {
      check(Number.isFinite(dx+dy+x+y+r) && x>=0 && x<=1 && y>=0 && y<=1,'invalid emitter');
      if (c) ink += r * (c.r+c.g+c.b);
      momentum += Math.hypot(dx,dy); draws += c ? 2 : 1;
      pathSignature += (x+2*y)*Math.hypot(dx,dy);
    };
    const replay = (mode, kick, hz, path=0, compressed=false) => {
      change('reaction', 0); change('responseMode', mode); change('kickStyle',kick);
      change('detector', 1); change('path',path); resetAudio(); flowTime = 0;
      ink = momentum = draws = pathSignature = 0;
      const start = eventId, hits = [], times = [];
      const dt = 1000/hz;
      for (let i=0;i<2*hz;i++) {
        const t = i*dt; testNow += dt;
        if (hz <= 60 || i%2 === 0) {
          const level = t>=1400 ? 0 : (t<100 || t>=700 && t<800) ? .85 : compressed ? .66 : .18;
          band.fill(0); band.fill(level,0,20); band.fill(level,64,84);
          const before = eventId; onSpectrum(band); if (eventId !== before) times.push(t);
        }
        const env = channels[0].envelopes[0];
        const pending = env.strength; advanceMotion(testNow, dt/1000);
        if (mode) moveFlow(testNow,dt/1000,false); else applyInputs();
        if (pending && !env.strength && env.applied) hits.push(t);
      }
      check(eventId-start === (mode===1?0:2) && hits.length === times.length,'extra or missed hit '+[mode,hz,times,hits]);
      check(times.every((t,i)=>Math.abs(t-700*i)<1 && hits[i]-t<=35), 'late decision');
      return {ink, momentum, draws, pathSignature, hits: hits.map(Math.round)};
    };
    try {
      for (const hz of [30,60,120]) {
        const flow = replay(1,0,hz), burst = replay(0,0,hz), redirect = replay(2,0,hz), split = replay(2,1,hz);
        for (const candidate of [redirect,split]) {
          check(Math.abs(flow.ink-candidate.ink)<1e-6 && Math.abs(flow.momentum-candidate.momentum)<1e-6,'budget drift');
        }
        check(redirect.draws===flow.draws && split.draws===flow.draws+2,'draw budget');
        replay(2,0,hz,1,true);
        results.push({hz, ink:Number(flow.ink.toFixed(3)), draws:{flow:flow.draws,bursts:burst.draws,
          redirect:redirect.draws,split:split.draws}, appliedMs:redirect.hits});
      }
      check(new Set([0,1,2,3,4].map(path=>replay(2,0,60,path).pathSignature.toFixed(2))).size===5,'paths coincide');
    } finally { splat = original; }
    return results;
  });
}

async function gpu({ navigate, run }) {
  await navigate(page);
  return run(() => {
    check(trailCapable, 'WebGL 2 not available');
    change('quality',3); change('simResolution',0); change('transition',0);
    change('bloomEnable',false); change('sunRaysEnable',false); tick(16);
    const field = target => {
      const pixels = new Float32Array(target.width*target.height*4);
      gl.bindFramebuffer(gl.FRAMEBUFFER,target.fbo);
      gl.readPixels(0,0,target.width,target.height,gl.RGBA,gl.FLOAT,pixels);
      check(gl.getError()===0 && pixels.every(Number.isFinite),'invalid field');
      return pixels;
    };
    const pixel = new Uint8Array(4);
    const sync = () => { gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel); };
    const screen = () => {
      const data = new Uint8Array(canvas.width*canvas.height*4);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,data);
      return data;
    };
    const diff = (a,b) => a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0);
    const clear = () => {
      for(const pair of [dye,velocity,pressure]) for(const target of [pair.read,pair.write]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER,target.fbo); gl.clear(gl.COLOR_BUFFER_BIT);
      }
    };
    // Match the integral of the clipped injection kernels, not the peak slider.
    // Run the actual GL passes. A pixel difference is not a listener judgment.
    const inject = splat, band = new Float32Array(128);
    function passage(mode, split, gain = 1) {
      change('reaction', 0); change('responseMode',mode); change('kickStyle',split);
      change('detector',1); resetAudio(); clear();
      flowTime = 0; seed = 48271; testNow = lastUpdateTime = 1000;
      let mass = 0;
      const pictures = [];
      const axis = (n, center, r) => {
        let sum = 0;
        for(let i=0;i<n;i++) sum += Math.exp(-(((i+.5)/n-center)**2)/r);
        return sum;
      };
      splat = (x,y,dx,dy,color,radius) => {
        if (color) {
          const r = correctRadius(radius/100);
          const area = axis(dye.width,x,r/(canvas.width/canvas.height)**2)*axis(dye.height,y,r);
          mass += area * gain * (color.r+color.g+color.b);
          color = {r:color.r*gain,g:color.g*gain,b:color.b*gain};
        }
        inject(x,y,dx,dy,color,radius);
      };
      try {
        for(let i=0;i<48;i++) {
          testNow += 1000/30;
          const level = i>=40 ? 0 : i<3 || (i>=21 && i<24) ? .85 : .18;
          band.fill(0); band.fill(level,0,20); band.fill(level,64,84);
          onSpectrum(band); tick(0);
          if ([4,19,25,47].includes(i)) pictures.push(screen());
        }
      } finally { splat = inject; }
      return {mass,pictures};
    }
    const flow = passage(1,0), burst = passage(0,0);
    const normalized = passage(0,0,flow.mass/burst.mass);
    const redirect = passage(2,0), split = passage(2,1);
    const differences = [normalized,redirect,split].map(candidate => {
      check(Math.abs(candidate.mass/flow.mass-1)<1e-6,'unmatched total dye');
      return candidate.pictures.map((p,i)=>diff(p,flow.pictures[i]));
    });
    check(differences.every(row=>row.every(x=>x>0)), 'rendered changes missing');
    check(redirect.pictures[3].some((v,i)=>i%4!==3 && v>0),'no remaining wake');
    check(diff(redirect.pictures[1],redirect.pictures[0])>0,'no drift on sustain');
    change('reaction',0); resetAudio();
    function stroke(swirl,lift,red) {
      clear(); change('turbulence',swirl); change('lift',lift);
      splat(.5,.5,65,40,{r:red,g:0,b:.08},1); step(1/60); return field(velocity.read);
    }
    const base=stroke(0,0,.12);
    check(!diff(base,stroke(0,0,.72)), 'color changed velocity without lift');
    check(diff(stroke(0,90,.12),stroke(0,90,.72))>0, 'lift not coupled to ink');
    const swirled=stroke(85,0,.12);
    check(diff(base,swirled)>0, 'swirl disappeared after projection');
    render(null); const classic=screen(); surface=1; render(null);
    check(diff(classic,screen())>0 && !diff(swirled,field(velocity.read)), 'surface changed motion or did not recolor');
    surface=0;
    // The tracer state must follow a reversal without a new emission. Exercise
    // recycling separately so a new lifetime cannot masquerade as movement.
    change('tracers',1); tick(17);
    const drive = sign => {
      gl.bindFramebuffer(gl.FRAMEBUFFER,velocity.read.fbo);
      gl.clearColor(sign*12,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.clearColor(0,0,0,1);
      advanceTrails(1/30);
      return field(particles.read);
    };
    const start=field(particles.read), right=drive(1), left=drive(-1);
    let turns=0;
    for(let i=0;i<start.length;i+=4)
      if (start[i+3]===left[i+3] && right[i]>start[i] && left[i]<right[i]) turns++;
    check(turns>400,'tracers failed to reverse');
    for(let i=0;i<42;i++) advanceTrails(.1);
    const renewed=field(particles.read);
    check(renewed.every((v,i)=>i%4!==3 || v!==start[i]),'expired tracer lifetime reused');
    change('tracers',0); tick(17);
    const plain=stroke(0,0,.3);
    change('tracers',2); change('echo',500); prepareTrails(); updateKeywords();
    advanceTrails(.05); render(null);
    check(diff(plain,field(velocity.read))===0,'display trails changed velocity');
    const timings=[];
    for(const [echo,tracers] of [[0,0],[300,0],[0,1],[300,2],[300,3],[0,0]]) {
      change('echo',echo); change('tracers',tracers); tick(17); tick(17); sync();
      check(!!historyField === !!echo && !!particles === !!tracers, 'trail activation');
      if (echo) check(historyField.width===160 && historyField.height===90,'history dimensions');
      const samples=[];
      for(let i=0;i<32;i++) {
        const start=realTime(); tick(1000/60); sync(); samples.push(realTime()-start);
      }
      samples.sort((a,b)=>a-b);
      const pairBytes = pair => pair ? pair.width * pair.height * 2 * 8 : 0;
      timings.push({echoMs:echo, tracers:poolSizes[tracers],
        trailTextureBytes:pairBytes(particles)+pairBytes(historyField),
        medianMs:+((samples[15]+samples[16])/2).toFixed(3), p95Ms:+samples[30].toFixed(3)});
      check(gl.getError()===0, 'GPU error after render');
      if(particles) {
        const p=field(particles.read), q=field(particles.write);
        check(p.length===4*poolSizes[tracers] && p.some((x,i)=>i%4===0 && x!==q[i]),'tracers did not move');
      }
      if(historyField) {
        const before=field(historyField.read); clear(); advanceTrails(.3);
        const after=field(historyField.read);
        check(before.some((v,i)=>i%4!==3 && v>.001 && Math.abs(after[i]-.5*v)<.001),'echo did not halve');
        stroke(0,0,.3);
      }
    }
    change('tracers',1); change('echo',250); tick(17); change('reduced',true); tick(17);
    check(!particles && !historyField && !trailFailure, 'reduced effects');
    change('reduced',false); tick(17);
    check(particles && historyField && gl.getError() === 0, 'trail reallocation');
    change('tracers',0); change('echo',0); tick(17);
    check(!particles && !historyField && gl.getError() === 0, 'trail shutdown');
    return {matchedInkPixelDifferences:differences, canvas:[canvas.width,canvas.height],
      synchronizedFramesPerCase:32,timings};
  });
}

async function pacing({ navigate, run }) {
  await navigate(page);
  return run(() => {
    change('transition',0); change('quality',3); change('simResolution',0);
    change('bloomEnable',false); change('sunRaysEnable',false);
    change('reaction',8);
    const polls = [];
    // Exercise the actual poll limiter against numerical FFT samples; no audio devices.
    const edges = Uint16Array.from({length:65}, (_,i) => Math.ceil(25*640**(i/64)*2048/48000));
    const analyser = {getFloatFrequencyData(data){ data.fill(-100); data[2]=-30; }};
    const input = {track:{muted:false},context:{state:'running'},edges,analysers:[analyser,analyser],
      fft:new Float32Array(1024),bands:new Float32Array(128),next:0,nextMeter:Infinity,audibleAt:0,silent:false};
    session = input;
    try {
      for (const limit of [1,2,3]) {
        change('frameLimit',limit); lastUpdateTime=0; resetAudio(); input.next=0;
        let count=0, draws=0;
        for (let i=0;i<120;i++) {
          const old=lastSample, drawn=lastUpdateTime;
          tick(1000/120);
          if (lastSample!==old) count++;
          if (lastUpdateTime!==drawn) draws++;
        }
        check(draws===[0,30,60,120][limit] && count===Math.min(60,draws),'render / poll coupling');
        polls.push({draws, polls:count});
      }
      check(channels[0].envelopes[0].raw>0 && !channels[0].envelopes[1].raw,'browser band mapping');
      const phase=flowTime; input.track.muted=true; tick(500);
      check(Math.abs(flowTime-phase-.1)<1e-6 && !channels[0].envelopes[0].strength,'stall catchup');
    } finally {session=null;}
    check(checkSource('window',{getVideoTracks:()=>[{getSettings:()=>({displaySurface:'window'})}]},
      {label:'System Audio'})!=='','ambiguous app audio accepted');
    const signals = new Float32Array(128).fill(.6);
    change('reaction',8); onSpectrum(signals); const oldEpoch=captureEpoch;
    stopAudio(); check(captureEpoch>oldEpoch,'replacement kept the old generation');
    onSpectrum(new Float32Array(128)); tick(40);
    check(channels.every(c=>c.envelopes.every(e=>!e.applied && !e.follower)),'stale hit after replacement');
    const tab={getVideoTracks:()=>[{getSettings:()=>({displaySurface:'browser'})}]};
    check(checkSource('browser',tab,{label:'Tab audio'})==='' &&
      checkSource('browser',tab,{label:'Application Audio'})!=='' &&
      checkSource('monitor',tab,{label:'Tab audio'})!=='' &&
      checkSource('mic',null,null)!=='','source scope');
    return polls;
  });
}

async function accessibility({ call, viewport, navigate, run }) {
  await viewport(360,720,true);
  await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  await navigate(page);
  for (const [type, points] of [['touchStart',[[50,160],[260,260]]],['touchMove',[[110,190],[210,220]]],['touchEnd',[]]]) {
    await call('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
    await run(() => tick(20));
    if (type==='touchMove') assert.equal(await run(() => activeTouches.size),2);
  }
  assert.equal(await run(() => activeTouches.size),0);
  await call('Emulation.setTouchEmulationEnabled',{enabled:false});
  await viewport(320,180);
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await navigate(page);
  await run(() => {
    check(properties.reduced.value && byId('option-tracers').disabled, 'system reduce motion');
    change('reaction',8); onSpectrum(new Float32Array(128).fill(.9)); tick(17); tick(34);
    check(channels.every(c=>c.envelopes.every(e=>!e.applied)), 'kick with reduced motion');
  });
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
}

async function fallback({ call, navigate, run }) {
  const { identifier } = await call('Page.addScriptToEvaluateOnNewDocument', { source: `const originalContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, opts) { return type === 'webgl2' ? null : originalContext.call(this,type,opts); };
    const getExtension = WebGLRenderingContext.prototype.getExtension;
    WebGLRenderingContext.prototype.getExtension = function(name) {
      return name === 'OES_texture_half_float_linear' ? null : getExtension.call(this,name);
    };` });
  await navigate(page);
  await run(() => {
    check(!trailCapable && byId('option-tracers').disabled, 'fallback unavailable');
    change('reaction', 8); onSpectrum(new Float32Array(128).fill(.5)); tick(17); tick(35);
    check(gl.getError()===0 && channels[0].envelopes[0].follower>0,'WebGL 1 hybrid');
  });
  await call('Page.removeScriptToEvaluateOnNewDocument', { identifier });
}

// Leave the first process with a non-default configuration, including an interrupted
// transition. The second process must restore the destinations without the old context.
async function seedRestart({ navigate, run }) {
  await navigate(page);
  await run(() => {
    localStorage.clear();
    byId('next').click();
    input('physics', 2); input('lift', 41); input('colorLeft', '#178aef');
    input('studio', true); input('exposure', 136); input('backgroundColor', '#152535');
    input('reaction', 9); input('tempo', 113); input('routing',true);
    input('route2_enabled',true); input('route2_depth',-63);
    input('profile',1); input('tracers',1); input('echo',250);
    input('frameLimit',2); input('reduced',true);
    input('diagnostics',true);
    tick(17);
    check(live.direction !== properties.direction.value, 'fixture must interrupt a look transition');
  });
}

async function settings({ call, navigate, viewport, run, click, screenshot, exportFile }) {
  await viewport(840,680);
  await navigate(page);
  const restored = () => {
    tick(17);
    check(byId('theme').value === '1' && properties.physics.value === 2 &&
      byId('edition').textContent === 'Edited', 'lost look or layer');
    check(live.direction === 315 && live.lift === 41 && live.exposure === 136 && live.studio === 1 &&
      fromHostColor(properties.colorLeft.value) === '#178aef' &&
      config.BACK_COLOR.b === 53, 'visual overrides not restored');
    check(properties.reaction.value === 9 && properties.path.value === 1 &&
      properties.tempo.value === 113 && properties.routing.value &&
      routes[2].enabled.value && routes[2].depth.value === -63, 'motion overrides not restored');
    check(config.DYE_RESOLUTION === 256 && config.SIM_RESOLUTION === 64 &&
      properties.frameLimit.value === 2 && properties.reduced.value &&
      properties.tracers.value === 1 && properties.echo.value === 250 &&
      !historyField && !particles, 'performance or accessibility not restored');
    check(!session && !pending && !properties.diagnostics.value, 'transient state restored');
    return JSON.parse(localStorage.getItem('fluidly.settings'));
  };
  const expected = await run(restored);
  await navigate(page);
  assert.deepEqual(await run(restored),expected);
  await click('#adjust');
  await click('[aria-controls="setup"]');
  await screenshot('settings');
  const file = await exportFile();
  const portable = JSON.parse(await readFile(file,'utf8'));
  assert.deepEqual(portable,expected);
  assert.equal(portable.version,1);
  assert(!Object.hasOwn(portable.values,'backgroundFile') && !Object.hasOwn(portable.values,'diagnostics'));
  await click('#factoryReset'); await click('#cancelReset');
  assert.deepEqual(await run(restored),expected);
  await click('#factoryReset'); await click('#confirmReset');
  await navigate(page);
  const reset = await run(() => {
    tick(17);
    check(!properties.preset.value && live.lift===0 && !properties.responseMode.value &&
      !properties.routing.value && !routes[2].enabled.value && !properties.echo.value &&
      !properties.reduced.value && config.SIM_RESOLUTION===128, 'reset failed after reload');
    return localStorage.getItem('fluidly.settings');
  });
  const importData = async text => run(async contents => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([contents],'settings.json',{type:'application/json'}));
    const picker = byId('settingsFile');
    picker.files = transfer.files;
    await picker.onchange();
    return {message:byId('saveStatus').textContent, stored:localStorage.getItem('fluidly.settings'),
      lift:live.lift, mode:properties.responseMode.value};
  },text);
  const bad = [
    '{', 'null', 'x'.repeat(65537),
    JSON.stringify({...portable,version:2}),
    JSON.stringify({...portable,values:{...portable.values,lift:999}}),
    JSON.stringify({...portable,values:{...portable.values,route0_source:5}}),
    JSON.stringify({...portable,values:{...portable.values,backgroundFile:'private.png'}}),
    JSON.stringify({...portable,values:{...portable.values,shading:'true'}})
  ];
  for (const text of bad) {
    const result = await importData(text);
    assert.match(result.message,/Nothing changed/);
    assert.equal(result.stored,reset);
    assert.equal(result.lift,0);
    assert.equal(result.mode,0);
  }
  // Model the interval where the user has not answered the browser's picker.
  const requestEpoch = await run(() => {
    pending = {kind:audioSource.value};
    refreshSync();
    return captureEpoch;
  });
  assert.match((await importData(JSON.stringify(portable))).message,/Imported/);
  assert(await run(epoch => captureEpoch !== epoch && !pending && !session, requestEpoch),
    'import did not invalidate outstanding permission request');
  assert.deepEqual(await run(restored),expected);
  await navigate(page);
  assert.deepEqual(await run(restored),expected);
  await run(() => {
    localStorage.clear();
    localStorage.setItem('fluids-v6.audio',JSON.stringify({source:'mic',reaction:2,responseMode:1,
      smoothing:290,intensity:61,quietBoost:22,deviceId:'never-copy',backgroundFile:'private.png'}));
  });
  await navigate(page);
  await run(() => {
    check(properties.responseMode.value===1 && properties.smoothing.value===290 &&
      intensity===.61 && properties.quietBoost.value===22 && audioSource.value==='mic','legacy migration');
    const saved = localStorage.getItem('fluidly.settings');
    check(!saved.includes('never-copy') && !saved.includes('private.png') && !session && !pending,'legacy privacy');
    localStorage.setItem('fluidly.settings','{');
  });
  await navigate(page);
  await run(() => {
    check(!properties.responseMode.value && byId('saveStatus').textContent.includes('Unreadable'),'corrupt storage');
    localStorage.setItem('fluidly.settings',JSON.stringify({format:'fluidly',version:42}));
  });
  await navigate(page);
  await run(() => {
    input('tempo',125);
    check(JSON.parse(localStorage.getItem('fluidly.settings')).version===42,'overwrote future version');
    localStorage.clear();
  });
  for (const source of [
    `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}})`,
    `Storage.prototype.setItem = () => { throw new DOMException('Full','QuotaExceededError'); }`
  ]) {
    const {identifier} = await call('Page.addScriptToEvaluateOnNewDocument',{source});
    await navigate(page);
    await run(() => {
      input('reaction',9); tick(17);
      check(properties.path.value===1 && byId('saveStatus').textContent.includes('temporary'),'storage failure lost UI');
    });
    await call('Page.removeScriptToEvaluateOnNewDocument',{identifier});
  }
  return {restart:true,reload:true,exportImport:true,rejectedFiles:bad.length,
    factoryReset:true,legacyMigration:true,storageFailures:['corrupt','newer','blocked','full']};
}

const suites = { ui, regression, controls, audio, motion, gpu, pacing, accessibility, fallback, settings };
const help = `Usage: node checks/motion.mjs [options]
  --only NAME[,NAME]  Run selected suites (default: all)
                      ${Object.keys(suites).join(', ')}
  --clip PATH         Instead replay a local audio file offline (first 5 s, repeatable)
  --system-audio      Test live system mix for 30 s in a visible browser (requires picker approval)
  --guided            With --system-audio, suggest music and wait before each 10 s test
  --browser PATH      Chrome, Chromium or Edge executable (default: discover)
  --screenshots DIR   Save local screenshots for UI and settings
  --json              Write one machine-readable report to stdout
  -h, --help          Show usage
Legacy: node checks/motion.mjs <executable> [screenshot directory]
Exit: 0 passed, 1 test or runtime failure, 2 invalid options or missing browser.`;

async function findBrowser(requested) {
  if (requested !== undefined) {
    const path = resolve(requested);
    if (statSync(path, {throwIfNoEntry:false})?.isFile()) {
      await access(path, constants.X_OK);
      return path;
    }
    throw Error(`Browser not found: ${requested}`);
  }
  const candidates = [];
  for (const base of [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA]) {
    if (base) candidates.push(join(base,'Google/Chrome/Application/chrome.exe'),join(base,'Microsoft/Edge/Application/msedge.exe'));
  }
  if (process.platform === 'darwin') candidates.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge');
  for (const dir of (process.env.PATH || '').split(delimiter)) {
    if (dir) for (const name of ['google-chrome','chromium','chromium-browser','microsoft-edge','chrome.exe','msedge.exe'])
      candidates.push(join(dir,name));
  }
  for (const path of candidates) {
    if (statSync(path, {throwIfNoEntry:false})?.isFile()) return path;
  }
  throw Error('No Chromium browser found. Supply --browser PATH.');
}

const json = process.argv.slice(2).includes('--json');
const report = { status:'failed', results:[], notMeasured:[
  'Physical device power and thermals', 'Live capture and sound-to-display latency',
  'Listener perception', 'Driver and total GPU memory'
] };
let current = 'options';
try {
  const { values, positionals } = parseArgs({ allowPositionals:true, options:{
    only:{type:'string'}, browser:{type:'string'}, screenshots:{type:'string'},
    clip:{type:'string',multiple:true}, 'system-audio':{type:'boolean'}, guided:{type:'boolean'},
    json:{type:'boolean'}, help:{type:'boolean',short:'h'}
  } });
  if (values.help) {
    console.log(help);
    process.exit(0);
  }
  if (positionals.length > 2 || (positionals.length && (values.browser || values.screenshots)))
    throw Error('Use either named options or the legacy positional arguments.');
  const clips = (values.clip ?? []).map(file => resolve(file));
  const systemAudio = values['system-audio'];
  if (values.guided && !systemAudio) throw Error('Use --guided with --system-audio.');
  if (values.guided && !process.stdin.isTTY) throw Error('The guide requires an interactive terminal.');
  if (systemAudio && (clips.length || values.only !== undefined || values.screenshots !== undefined || positionals.length > 1))
    throw Error('Use --system-audio separately from --clip, --only and --screenshots.');
  if (clips.length && (values.only !== undefined || values.screenshots !== undefined || positionals.length > 1))
    throw Error('Use --clip separately from --only and --screenshots.');
  for (const [i,file] of clips.entries()) {
    if (!statSync(file, {throwIfNoEntry:false})?.isFile()) throw Error(`Clip ${i+1} is not a local file.`);
  }
  const requested = new Set(values.only === undefined ? Object.keys(suites) : values.only.split(','));
  for (const name of requested) if (!Object.hasOwn(suites,name)) throw Error(`Unknown suite: ${name}`);
  report.requested = values.guided ? listeningGuide.map(phase => `system-audio: ${phase.name}`)
    : systemAudio ? ['system-audio'] : clips.length ? clips.map((_,i) => `clip ${i+1}`)
    : Object.keys(suites).filter(name => requested.has(name));
  if (systemAudio) report.notMeasured[1] = 'Sound-to-display latency and missed beats';
  const executable = await findBrowser(values.browser ?? positionals[0]);
  const images = values.screenshots ?? positionals[1];
  if (images === '') throw Error('Supply a screenshot directory.');
  if (images) await mkdir(images, {recursive:true});
  current = 'startup';
  const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const file = index.match(/include_relative (Fluidlyv[\w.-]+\.html)\s/)[1];
  page = new URL('../' + file, import.meta.url);
  report.build = file;
  const profile = await mkdtemp(join(tmpdir(),'fluidly-check-'));
  const options = { executable, images, profile, systemAudio };
  function passed(name, metrics) {
    report.results.push({name,status:'passed',metrics});
    if (!json) {
      console.log(`PASS ${name}`,systemAudio ? '' : metrics ?? '');
      if (clips.length) console.table(metrics.cases);
    }
  }
  try {
    async function qualify(browser, index) {
      report.browser = (await browser.call('Browser.getVersion')).product;
      if (!systemAudio) await browser.viewport(320,180);
      await browser.navigate(page);
      report.renderer = await browser.run(() => {
        const debug = gl.getExtension('WEBGL_debug_renderer_info');
        return debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      });
      if (!json) console.log(file,report.browser,report.renderer);
      if (systemAudio) {
        current = report.requested[index ?? 0];
        const cases = await measureSystemAudio(browser, values.guided ? [index] : undefined);
        if (values.guided) explainPhase(cases[0]);
        else if (!json) console.table(cases);
        if (cases.some(row => !row.signalPolls)) {
          report.results.push({name:current,status:'inconclusive',metrics:cases});
          throw Error('No signal in one or more phases. Check system audio sharing and play authorized audio throughout.');
        }
        passed(current, cases);
        return;
      }
      if (clips.length) {
        current = report.requested[index];
        await enableClock(browser);
        passed(current, await measureClip(browser, page, clips[index]));
        return;
      }
      if (requested.has('ui')) {
        current = 'ui';
        await ui(browser);
        passed(current);
      }
      if (requested.has('audio')) {
        current = 'audio';
        await liveProbe(browser);
      }
      await enableClock(browser);
      for (const name of report.requested) {
        if (name === 'ui' || name === 'settings') continue;
        current = name;
        const metrics = await suites[name](browser);
        passed(name,metrics);
      }
      if (requested.has('settings')) {
        current = 'settings';
        await seedRestart(browser);
      }
    }
    if (values.guided || clips.length) {
      for (const i of report.requested.keys()) {
        current = report.requested[i];
        // The browser and its capture timeout exist only during the measurement.
        if (values.guided) await preparePhase(i);
        await withBrowser(options, browser => qualify(browser, i));
      }
      if (values.guided)
        console.error('Guide complete. A pass confirms signal and rendering, not musical accuracy. Use --clip for matched comparisons.');
    } else await withBrowser(options, qualify);
    if (report.requested.includes('settings')) {
      await withBrowser(options, async browser => {
        await enableClock(browser);
        const metrics = await settings(browser);
        passed('settings', metrics);
      });
    }
    current = 'cleanup';
  } finally {
    await rm(profile,{recursive:true,force:true,maxRetries:4});
  }
  report.status = 'passed';
} catch (error) {
  process.exitCode = current === 'options' ? 2 : 1;
  report.failure = {stage:current, message:error.message};
  if (!json) console.error(`FAIL ${current}: ${error.message}`);
}
if (json) console.log(JSON.stringify(report));
else if (process.exitCode === 2) console.error(help);
else console.log(`${report.results.length} suites passed. Not measured: ${report.notMeasured.join('; ')}.`);
