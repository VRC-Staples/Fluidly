import { createInterface } from 'node:readline';

export const listeningGuide = [
  {
    name: 'Bursts',
    music: 'Pick a sparse drum groove. Try the opening beat of Michael Jackson’s “Billie Jean” or a dry kick and snare loop.',
    watch: 'Listen for separated hits. Look for short splashes on attacks, with space between them.',
  },
  {
    name: 'Flow',
    music: 'Pick sustained strings or ambient chords. Try the opening strings of Barber’s “Adagio for Strings” or a slow synth pad.',
    watch: 'Follow a long note. The current should build, drift and ease back as the note fades.',
  },
  {
    name: 'Hybrid',
    music: 'Pick drums over sustained layers. Try a passage of Massive Attack’s “Teardrop” where the beat and voice overlap.',
    watch: 'Watch the current between hits. It should keep moving and bend on accents, not just get brighter.',
  },
];

export async function preparePhase(index) {
  const {name, music, watch} = listeningGuide[index];
  if (!index) console.error(`Fluidly · Guided system audio test
Three 10-second tests: Bursts → Flow → Hybrid. You control playback.
Use recordings you have permission to analyze. Mute notifications and other apps:
the browser shares the whole system mix. Each test disconnects before the next.
Keep Fluidly visible. Do not draw or adjust controls during a test.
Reduced motion can suppress bursts and kicks. Stop sharing at any time to abort.`);
  console.error(`
${index + 1}/${listeningGuide.length} · ${name} · Not sharing
${music}
${watch}
Start playback with at least 10 seconds left after you approve the picker.
In the browser choose Entire Screen → Share system audio → Share.
The 10-second measurement starts when connected. Return here when the window closes.`);
  const input = createInterface({input:process.stdin, output:process.stderr});
  input.on('SIGINT', () => input.close());
  try {
    input.setPrompt('Enter: open picker   Q: quit > ');
    input.prompt();
    for await (const answer of input) {
      if (!answer.trim()) return;
      if (answer.trim().toLowerCase() === 'q') break;
      input.prompt();
    }
    throw Error('Guide canceled before sharing. Completed results are retained in this report.');
  } finally {
    input.close();
  }
}

export function explainPhase(row) {
  console.error(`Sharing stopped · ${row.response}`);
  if (!row.signalPolls) {
    console.error('No signal detected. Check playback, volume and the system audio checkbox.');
    return;
  }
  console.error(`Signal detected on ${row.signalPolls} of ${row.polls} audio polls.`);
  if (row.events !== null)
    console.error(`${row.events} detected attacks. Compare with the hits you heard, not the song’s BPM.`);
  if (row.flowActiveFraction !== null)
    console.error(`Flow was active on ${Math.round(100 * row.flowActiveFraction)}% of frames.`);
  console.error(`95% of frame intervals were at most ${row.frameIntervalP95Ms.toFixed(1)} ms. This is not audio latency.`);
}

// Runs inside Fluidly. Observe the app's own analyzer and render loop; never
// request a second stream or send audio, spectra or device labels over DevTools.
export async function observeSystemAudio(phaseMs, modes = [0, 1, 2]) {
  const epoch = captureEpoch;
  const deadline = performance.now() + 45000;
  while (pending && captureEpoch === epoch) {
    if (performance.now() >= deadline) throw Error('System audio picker timed out.');
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  const source = session;
  if (captureEpoch !== epoch || source?.kind !== 'monitor')
    throw Error('System audio not connected. Choose Entire Screen and enable system audio, or cancel the test.');

  // requestAnimationFrame can stop indefinitely while hidden. End sharing
  // independently of frame callbacks, including if the CLI disconnects.
  const interrupt = () => {
    if (session === source && document.hidden) stopAudio();
  };
  document.addEventListener('visibilitychange', interrupt);
  const timeout = setTimeout(() => {
    if (session === source) stopAudio();
  }, modes.length * phaseMs + 5000);
  try {
    if (document.hidden) throw Error('Keep Fluidly visible during the test.');
    change('randomSplats', false);
    change('detector', 1);
    const cases = [];
    for (const mode of modes) cases.push(await sample(mode));
    return cases;
  } finally {
    clearTimeout(timeout);
    document.removeEventListener('visibilitychange', interrupt);
    if (session === source) stopAudio();
  }

  async function sample(mode) {
    change('responseMode', mode);
    resetAudio();
    const response = properties.responseMode.options[mode].label;
    document.title = `Fluidly · Testing ${response}`;
    const start = performance.now(), firstEvent = eventId;
    const intervals = [];
    let previousFrame = lastUpdateTime, previousSample = lastSample;
    let polls = 0, signalPolls = 0, active = 0, frames = 0;
    do {
      await new Promise(requestAnimationFrame);
      if (captureEpoch !== epoch || session !== source || source.track.readyState !== 'live')
        throw Error('System audio stopped or switched before the test finished.');
      if (document.hidden || config.PAUSED || source.track.muted || source.context.state !== 'running')
        throw Error('Test interrupted. Keep Fluidly visible, running and unmuted.');
      if (properties.responseMode.value !== mode) throw Error('Response mode changed during the test.');
      if (gl.isContextLost()) throw Error('Graphics context lost.');
      if (lastUpdateTime === previousFrame) continue;
      if (frames++) intervals.push(lastUpdateTime - previousFrame);
      previousFrame = lastUpdateTime;
      if (lastSample !== previousSample && Number.isFinite(lastSample)) {
        previousSample = lastSample;
        polls++;
        if (lastSound === lastSample) signalPolls++;
      }
      if (mode && channels.some(c => c.envelopes.some(e => e.follower > .025))) active++;
    } while (performance.now() - start < phaseMs);
    const elapsed = performance.now() - start;
    if (!polls || !intervals.length) throw Error(`No audio polls or frames during ${response}.`);
    intervals.sort((a,b) => a-b);
    return {response, durationMs:Math.round(elapsed), polls, signalPolls,
      events:mode === 1 ? null : eventId - firstEvent,
      flowActiveFraction:mode ? active / frames : null,
      frameIntervalP95Ms:intervals[Math.ceil(intervals.length * .95) - 1]};
  }
}

export async function measureSystemAudio({run, click}, modes = [0, 1, 2]) {
  if (!await run(() => canShareSystem && !session && !pending))
    throw Error('System audio unavailable. Try desktop Chrome or Edge on a supported OS.');
  console.error(`Choose Entire Screen and enable system audio within 45 seconds. Other apps and notifications may be audible. Keep Fluidly visible for ${10 * modes.length} seconds.`);
  // Use the same button, source checks and teardown as a manual session. Only
  // the operator can approve the browser picker. Never fall back to microphone.
  await click('#listen');
  try {
    return await run(observeSystemAudio, 10000, modes);
  } finally {
    await run(() => { if (session || pending) stopAudio(); });
  }
}
