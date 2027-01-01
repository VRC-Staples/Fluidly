# Fluidly

Stir colorful fluid with your mouse or touch, or let music shape the current. Fluidly runs in your browser without an account or installation. Audio is optional.

[Open Fluidly](https://vrc-staples.github.io/Fluidly/) · [Download HTML (0.9.0)][html] · [Frame-Rust wallpaper][wallpaper]

**New in 0.9.0:** Hybrid keeps the current moving between hits and bends it on each accent. Try **Settings → Audio → Audio preset → Orrery**. Then [shape the motion](#shape-the-motion) with five paths, color changes and optional trails.

To use Fluidly offline, open the downloaded `Fluidlyv0.9.0.html` file. No server is required. Fluidly saves your settings in this browser when storage is available. Before you move or replace the file, [export your settings](#save-or-move-your-settings) if your version supports it.

<details open>
<summary>Default colors</summary>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="demos/original.png">
    <img src="demos/original.gif" width="500" alt="The cursor traces a figure eight through the fluid, pulling trails of color behind it.">
  </picture>
</p>

</details>

Drag your mouse or swipe to stir the fluid. In **Settings → Looks**, open **Palette** to compare colors. Pick a swatch to apply it, or press `Esc` to go back. Physics and lighting can be changed separately.

- Press `P` to pause or resume. You can still draw while paused.
- Press `Space` to add a burst of color.

## Audio (optional)

You can draw without sharing audio.

**Sync system audio** opens the browser picker, even if you used a different source last time. System audio can include notifications and other apps. To share it, choose **Entire screen** and turn on **Share system audio**.

For another source, open **Settings → Audio**. Choose a source and press **Connect**. On phones, start in Settings. If you see **Sync audio** instead of **Sync system audio**, it opens the same settings.

### Which source should I use?

| Source | What Fluidly hears | Where to try it |
| --- | --- | --- |
| System audio | The sound your computer plays, including other apps | Desktop Chrome or Edge on Windows or macOS, or Chrome on ChromeOS. Look for the system audio switch. |
| Browser tab | One tab, not the rest of the browser | Desktop Chrome or Edge. Choose the tab that plays the sound and enable tab audio. |
| App window | One app, sometimes including its other windows | Try current Chrome or Edge on Windows 11 or macOS 14.2 or later. The picker must offer application audio. |
| Microphone | Sounds near your microphone | Desktop or mobile browsers with microphone permission. This may be the only option on a phone. |

The [browser decides which sources offer audio](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia). The table is guidance, not a compatibility guarantee. Automated checks target desktop Chrome and Edge on Windows using offline audio, not live sharing. Firefox, Safari and physical mobile devices are unverified for 0.9.0.

Audio presets change how the fluid moves, not what you hear. Choose **Flow** for sustained sounds, **Bursts** for sudden changes or **Hybrid** for both. **Quiet boost** brings out softer sounds. You can also adjust the bass, midrange and treble separately.

### Shape the motion

In **Settings → Motion**, change **Motion style** to move the current without changing the palette. **Confluence** pushes inward, **Orbit** circles the center, **Aurora** rises in curtains, **Weave** crosses streams and **Fountain** shoots up from below.

- **Hybrid** keeps Flow moving between attacks. **Impact** bends the stream. **Redirect** turns the next push; **Split kick** sends some of it to the edge. **Smoothing** and **Release** control how quickly the current builds and fades.
- **Audio → Detection & calibration** lets you compare level rise with spectral rise, adjust input trim and inspect the three bands on each side. The readings are relative levels, not sound pressure. **Count each bass bin once** changes browser bass weighting; leave it off for the original response.
- **Motion → Tempo & phrases** lets you tap a pulse or set the tempo, then restart the path. **Remember phrase** stores the current path, phase and look for this session. **Return** recalls them using your Looks transition time. It does not play back audio or rewind the fluid.
- **Modulation routes** links a band, brightness, clock or accent to a control. Turn on **Use routes** and enable individual rows. Negative depth reverses the response. Rest adds a fixed offset; Limit caps the row. Turn off **Use routes** to return to the base settings. Only Hybrid uses the Kick destination.
- **Surface blend** and **Color response** recolor the finished picture without steering the fluid. **Trails & swirl** adds a fading echo, velocity-following tracers or local rotation. Echo and tracers require WebGL 2. Try one at a time and turn them off if motion stutters.
- **Setup → Reduce motion** suppresses automatic bursts, idle animation, kicks, trails and local swirl. Manual drawing and continuous Flow remain available. Use Pause to stop transport.

The tap clock follows your tempo. Neither it nor the attack detector identifies the first beat of a bar.

### Save or move your settings

Changes save automatically in this browser when local storage is available. Fluidly remembers your look and layer overrides, custom colors, audio and motion controls, routes, effects, performance and accessibility preferences. It restores the destination of a transition, not a partially blended frame. Earlier audio preferences migrate if the browser makes them available to this page.

Open **Settings → Setup → Saved settings**:

- **Export JSON** downloads `fluidly-settings.json`. Keep a copy before renaming or moving the HTML file, changing browsers, clearing site data or upgrading. Local `file://` storage varies by browser and file location; private browsing can discard it.
- **Import JSON** replaces your settings with a supported Fluidly export. Invalid files leave the current settings unchanged. If storage is blocked or full, you can still import and export for the current session.
- **Restore factory defaults…** asks for confirmation before resetting all settings and removing the active background image. The **Reset** button under Looks only resets the look.

Only the source type is remembered, never a device ID, path, permission or recording. Importing or resetting cancels a pending connection but does not switch a connected input. Background images, the current fluid, diagnostic readings and remembered phrase are not exported. Choose your image again on another device.

### Switching and privacy

Choosing another source leaves the current input connected until you press **Switch**. That stops the old input before the new request. **Reconnect** lets you pick another tab or window of the same type.

Use **Cancel sync** to cancel a pending request. To disconnect, select **Stop sharing** or **Stop mic**.

Your browser asks for permission each time you share a tab, window or screen. Fluidly stops the video track immediately and analyzes the audio on your device. It does not record or upload the audio.

If local storage is available, Fluidly remembers the source type and response settings. It does not save a sharing permission or reconnect automatically. Your browser manages microphone permission separately.

### If audio sync does not work

- **Missing app:** Restore its window before opening the picker. Minimized windows and background apps without a visible window may not appear.
- **Only system audio available:** If you want one app, cancel the request. Try **Browser tab** if the app has a web player. Fluidly rejects tab or app audio that the browser does not clearly identify.
- **No audio shared:** Select **Connect** again in **Settings → Audio**. Turn on audio in the picker before you share.
- **No sound detected:** Make sure that the source is playing and not muted. Protected content may stay silent.
- **No microphone access:** Check [microphone permissions](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) in your browser and device settings. Some browsers block capture outside secure pages.
- **The browser switches tabs:** Fluidly [asks the browser to keep the simulation in view](https://developer.chrome.com/docs/web-platform/conditional-focus). If the browser switches anyway, return to the Fluidly tab.

<details>
<summary>More examples</summary>

Changing the palette

![The same swirls shift from green to copper to blue.](demos/palette.gif)

Flow

![Bright cyan and violet swirls curl into fine threads across a dark background.](demos/flow.gif)

</details>

## Automated checks

With Node.js 22 or later and an installed Chrome, Chromium or Edge, run these commands from the repository root. No package install, server, microphone or account is needed.

```sh
node checks/motion.mjs
node checks/motion.mjs --only audio,motion,pacing
node checks/motion.mjs --only settings,ui --screenshots ./shots
node checks/motion.mjs --browser "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --json
node checks/motion.mjs --help
```

The default run checks the standalone HTML selected by `index.html`. Each invocation uses a disposable browser profile. `settings` restarts the browser with that profile and checks a real export, import, reload, migration, reset and storage failures. `ui` and `settings` can save local PNGs. `controls` tests calibration, routes and cues. `regression` compares seeded frame checksums with archived 0.8.0 in the same browser. `accessibility` checks touch and reduced motion; `fallback` exercises WebGL 1 without linear filtering.

`audio` sends synthetic tone pulses through offline Web Audio. It matches detected events once within 80 ms of each target and reports signed decision errors, missed hits and extras. `motion` replays band controls at 30/60/120 Hz; `pacing` counts draws and polls separately. `gpu` requires WebGL 2 and compares matched-ink frames, tracer motion, echo decay, synchronized frame times and logical trail texture bytes. The small-canvas timings include a readback, not presentation. None of these tests measures physical device power, live sound-to-screen latency or listener preference.

`--json` prints one report. Exit `0` means all selected checks passed, `1` means a test or runtime failure, `2` means an argument or browser discovery error. On failure inspect the reported stage and rerun it with `--only`. Supply `--browser` with the executable path if discovery fails.

### Optional: test live system audio

For a guided listening session, run this in an interactive terminal:

```sh
node checks/motion.mjs --system-audio --guided
```

You control playback. Use recordings you have permission to analyze. The guide waits with sharing **off** while you choose each passage. Start the music, press **Enter**, then choose **Entire Screen → Share system audio → Share**. Keep Fluidly visible. Each 10-second test disconnects automatically and explains the results before you choose the next passage. Press **Q** then **Enter** at a prompt to quit. Add `--json` to send only the report to stdout; instructions stay on stderr.

| Step | What to play | What to look for |
| --- | --- | --- |
| 1. Bursts | A sparse kick and snare groove, like the intro to Michael Jackson’s *Billie Jean* | Distinct splashes on attacks, not constant firing |
| 2. Flow | Sustained strings, like the opening of Barber’s *Adagio for Strings* | Gradual movement that carries through a held note |
| 3. Hybrid | A beat under a sustained vocal, like Massive Attack’s *Teardrop* | A continuous current that turns on hits |

For one uninterrupted 30-second run with a single approval, omit `--guided`:

```sh
node checks/motion.mjs --system-audio --json
```

Start audio you have permission to analyze. The command opens a separate, visible desktop Chrome or Edge window. In the browser picker, choose **Entire Screen**, enable **Share system audio** and confirm within 45 seconds. This shares the **whole system mix**, including other apps and notifications. Fluidly stops the video track immediately. The CLI does not control playback, save audio or video, or take screenshots. It never substitutes your microphone. Cancel the picker or use **Stop sharing** to abort.

Keep Fluidly visible and leave the controls alone. It tests Bursts, Flow and Hybrid for 10 seconds each, with random idle bursts off, then disconnects. Each phase reports analyzer polls, polls above the signal threshold, detected attacks where applicable, the fraction of frames with an active Flow follower and the 95th-percentile render interval. These are consecutive sections of live input, not a matched replay or a measure of missed beats, delivered latency or musical quality. Reduced motion follows the system preference.

Use `--system-audio` separately from `--only`, `--clip` and `--screenshots`. Without `--json`, the CLI prints a table. A canceled, interrupted or silent phase is not a pass. If your browser does not offer system audio, use the offline clip check below.

### Optional: compare local audio clips

```sh
node checks/motion.mjs --clip "bass.wav" --clip "quiet-to-loud.wav" --json
```

Use short local files you have permission to analyze. The browser decodes each whole file in memory and replays up to the first five seconds silently, in argument order. No streaming service, capture, audio output or saved audio is involved. Use `--clip` instead of `--only` or `--screenshots`. Reports identify clips by number, not filename.

Compare bass, fast percussion, sustained voice, quiet passages, stereo changes and sudden transitions. Each clip runs through Bursts, Flow, Hybrid on all five paths, then Hybrid with modulation, color response, tracers and echo together. Check `events` against known attacks, `flowActiveFraction` for sustained input and `meanRgbChange` for visible change. Nearly white frames (`whiteFraction`) can hide detail. `synchronizedP95Ms` includes GPU readback, not audio decoding or presentation. A pass means replay finished without errors, not that the response was musically correct.

## Desktop wallpaper

If you use [Frame-Rust](https://github.com/aliumutidiz/frame-rust), extract the [wallpaper ZIP][wallpaper] and add the folder as a web wallpaper. Keep `index.html` and `project.json` together.

The host supplies stereo bands and manages wallpaper settings. Use its controls for Hybrid, motion styles, tempo, surface color, trails and reduced motion. Browser capture, file-based settings, phrase buttons, browser FFT calibration, band readings and the route editor belong to the standalone page.

## Credits

Fluidly is a fork of [Fluids v6 by rocksdanister](https://github.com/rocksdanister/WebGL-Fluid-Simulation/releases/tag/v6), based on [Pavel Dobryakov’s WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation).

[Blue noise texture](https://momentsingraphics.de/BlueNoise.html) by Christoph Peters ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).

[Older versions](archive/) · [Changelog](CHANGELOG.md) · [Report a bug](https://github.com/VRC-Staples/Fluidly/issues)

<details>
<summary>MIT license</summary>

```text
Copyright (c) 2017 Pavel Dobryakov

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

[html]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.9.0/Fluidlyv0.9.0.html
[wallpaper]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.9.0/Fluidly-Frame-Rust-v0.9.0.zip
