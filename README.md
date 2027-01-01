# Fluidly

Drag or swipe to draw trails of color in your browser. With audio connected, a drum hit can send out a splash and a held note can keep the current moving.

[**Open Fluidly**](https://vrc-staples.github.io/Fluidly/) · [Download standalone HTML (v0.9.0)][html] · [Download Frame-Rust wallpaper (ZIP)][wallpaper]

Draw without an account, installation or audio permission. For offline use, open `Fluidlyv0.9.0.html` in your browser. No server required.

<details open>
<summary>Preview: drawing with the default colors</summary>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="demos/original.png">
    <img src="demos/original.gif" width="500" alt="The cursor traces a figure eight through the fluid, pulling trails of color behind it.">
  </picture>
</p>

</details>

<details>
<summary>Watch two more animations: palette changes and Flow</summary>

**Palette:** The same swirls change color without starting over.

![Swirls shift from green to copper to blue.](demos/palette.gif)

**Flow:** Sustained sound draws out long, curved trails.

![Bright cyan and violet swirls curl into fine threads across a dark background.](demos/flow.gif)

</details>

## Get started

- **Change the look.** Open **Settings → Looks → Palette**. Select a swatch or press `Esc` to go back. You can change **Physics** and **Lighting** separately.
- **Pause the motion.** Press `P` to pause or resume. You can still draw while paused. Press `Space` to add a burst of color.
- **Use less motion.** Turn on **Settings → Setup → Performance → Reduce motion**. This stops idle motion, automatic bursts, kicks, trails and local swirl. You can still draw or use Flow.

[Connect audio](#audio-optional) · [Shape the motion](#shape-the-motion) · [Save settings](#save-or-move-your-settings) · [Set up a wallpaper](#desktop-wallpaper) · [Run the tests](#automated-checks)

## Audio (optional)

Start with the sound you want to share. If you only want music from one tab, choose **Browser tab** instead of **System audio**.

1. Start playback, then open **Settings → Audio** in Fluidly.
2. Choose a source and select **Connect**. For a tab, window or screen, select the matching item in the browser picker and turn on audio.
3. Under **Audio response**, choose a **Response** or try **Audio preset → Orrery** for a circular Hybrid current.

| Response | What you see | Try it with |
| --- | --- | --- |
| **Bursts** | A short splash when the sound changes sharply | A drum groove with gaps between hits |
| **Flow** | A current that builds and fades with the sound | A held vocal note or a string passage |
| **Hybrid** (new in 0.9.0) | A steady current that bends on each accent | Drums under a sustained melody |

The controls change the picture, not playback volume. Adjust **Bass**, **Midrange** and **Treble** separately. Use **Quiet boost** to bring out softer passages.

### Which source should I use?

| Source | What Fluidly hears | How to share it |
| --- | --- | --- |
| **Browser tab** | One tab | In desktop Chrome or Edge, select the playing tab and enable tab audio. |
| **App window** | One app, possibly including its other windows | Choose application audio, not system audio. Try current Chrome or Edge on Windows 11 or macOS 14.2 or later. |
| **Microphone** | Sounds in the room | Allow microphone access. On phones, start in **Settings → Audio**. This may be the only source. |
| **System audio** | Everything your computer plays, including notifications and other apps | Choose **Entire Screen** and enable **Share system audio**. Try desktop Chrome or Edge on Windows or macOS, or Chrome on ChromeOS. |

**Sync system audio** always opens the screen picker, even if you last used a different source. **Sync audio** opens the source settings instead.

The [browser and operating system determine which sources offer audio](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia). The table is a guide, not a compatibility guarantee. Automated tests for 0.9.0 used desktop Chrome and Edge on Windows with isolated audio inputs. Firefox, Safari and physical mobile devices remain unverified.

### Switching and privacy

- **Switch** stops the current input before requesting the new one. Selecting a different source alone does not switch it.
- **Reconnect** requests the same source type again. Use it to pick another tab or window.
- **Cancel sync** cancels a pending request. **Stop sharing** or **Stop mic** disconnects an active input. Pausing the fluid does not disconnect audio.

The browser asks each time you share a tab, window or screen. Fluidly immediately stops the video track and analyzes audio on your device. It does not record or upload audio. Fluidly never saves a sharing grant or reconnects automatically. Your browser manages microphone permission separately.

### If audio sync does not work

<details>
<summary>Missing sources, silent audio or no visible reaction</summary>

| Problem | What to try |
| --- | --- |
| An app is missing | Restore its window before opening the picker. Minimized windows and background apps may not appear. |
| Only system audio is available | If you want just one app, cancel. Try **Browser tab** with its web player. Fluidly rejects tab or app audio if the browser cannot identify its source. |
| No audio shared | Select **Connect** again. Enable audio in the picker before you share. |
| No sound detected | Make sure the source is playing and unmuted. Protected content may stay silent. |
| Sound plays but the picture barely moves | Resume if paused. Raise **Reaction intensity** and at least one band above zero. With **Reduce motion** on, try **Flow** instead of **Bursts**. |
| No microphone access | Check [microphone permissions](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) in your browser and device settings. Try the [HTTPS version of Fluidly](https://vrc-staples.github.io/Fluidly/). |
| The browser switches tabs | Return to Fluidly. The browser may override [Fluidly’s request to stay in view](https://developer.chrome.com/docs/web-platform/conditional-focus). |

</details>

## Shape the motion

Open **Settings → Motion → Choreography**. If **Motion style** is missing, select **Use Flow** or **Use Hybrid**. Bursts has no continuous path.

Try **Orbit** for circles or **Fountain** for upward jets. **Confluence** pushes inward, **Aurora** rises in curtains and **Weave** crosses streams. Changing the path leaves your palette alone.

<details>
<summary>Fine-tune the current, accents and color</summary>

- **Smoothing (ms)** sets how quickly the current builds. **Release (ms)** sets how long it takes to fade.
- In Hybrid, raise **Impact** for a sharper turn. Under **Accent**, choose **Redirect** to turn the next push or **Split kick** to send part of it sideways.
- **Color response** changes the surface color with the sound. **Tempo & phrases → Surface blend** sets the base amount. Neither changes the path of the fluid.
- Under **Trails & swirl**, try **Echo half-life (ms)** for a fading image or **Tracers** for lines that follow the current. Both need WebGL 2. If motion stutters, turn them off. **Local swirl** adds rotation to each push.

</details>

<details>
<summary>Tap a tempo, recall a phrase or link bass to motion</summary>

Under **Motion → Tempo & phrases**, select **Tap tempo** twice in time with the music. Alternatively, set **Tempo (BPM)** and turn on **Sync path to tempo**. Select **Restart path** on the next downbeat. Fluidly follows your timing. It does not detect the first beat of a bar.

Select **Remember phrase** to save the current path, its position in the cycle and the look for this session. **Return** recalls them using your **Looks** transition time. It does not replay audio or rewind the fluid.

To make bass notes push the current harder:

1. Under **Motion → Modulation routes**, turn on **Use routes**.
2. Open the first route and select **Enabled**. Choose **Bass** as the **Source** and **Push** as the **Destination**.
3. Raise **Depth** for a stronger push. Use a negative value to reverse the effect.

Each of the four routes can listen to a band, brightness, the clock or an accent. **Rest** adds a fixed offset. **Limit** caps the change. **Accent** controls **Kick** in Hybrid only. Turn off **Use routes** to return to the base settings.

</details>

<details>
<summary>Adjust audio detection and read the meters</summary>

Open **Settings → Audio → Detection & calibration**. In Bursts or Hybrid, **Level rise** responds to a jump in volume. **Spectral rise** responds to new energy at particular frequencies.

Use **Input trim** to adjust the response without changing playback. **Show band readings** displays relative levels for three bands on each side, not sound pressure. **Count each bass bin once** changes how the browser weights low frequencies. Leave it off for the original response.

</details>

## Save or move your settings

Fluidly saves changes in this browser when local storage is available. It remembers your look, custom colors, audio controls, motion, routes, effects, performance and accessibility settings. If you close the page during a transition, it restores the chosen look, not the halfway point.

**Before you move, rename or replace the HTML file, export a copy.** Storage for `file://` pages can depend on the browser and file location. Private browsing or clearing site data can erase saved settings. Fluidly imports earlier audio preferences only if the browser makes them available.

Open **Settings → Setup → Saved settings**:

- **Export JSON** downloads `fluidly-settings.json`. Use it to move your settings to another browser or device.
- **Import JSON** replaces your settings with a supported export. Invalid files leave your settings unchanged. Import and export still work if browser storage is blocked or full.
- **Restore factory defaults…** asks for confirmation before resetting all settings and removing the background image. To reset only the look, use **Settings → Looks → Reset**.

Fluidly remembers the source type, not a device ID, file path, permission or recording. Imports and factory resets cancel pending connections but do not switch an active input. Exports omit background images, the current fluid, diagnostic readings and remembered phrases. Choose your background image again after moving devices.

## Desktop wallpaper

If you use [Frame-Rust](https://github.com/aliumutidiz/frame-rust), extract the [wallpaper ZIP][wallpaper]. Keep `index.html` and `project.json` together and add the folder as a web wallpaper. The ZIP does not include Frame-Rust.

Frame-Rust supplies stereo audio levels and manages wallpaper settings. Use its controls for Hybrid, motion styles, tempo, surface color, trails and reduced motion. Use the standalone page for browser capture, JSON settings, phrase buttons, browser bass calibration, band readings and the route editor.

## Automated checks

You only need the command-line tools to test Fluidly. From the repository root, run the following command with Node.js 22 or later and Chrome, Chromium or Edge installed:

```sh
node checks/motion.mjs
```

The default run tests the standalone page selected by `index.html` in a temporary browser profile. It needs no package installation, server, account or live audio. The GPU suite requires WebGL 2.

<details>
<summary>Choose tests, save screenshots or read a JSON report</summary>

```sh
node checks/motion.mjs --only audio,motion,pacing
node checks/motion.mjs --only settings,ui --screenshots ./shots
node checks/motion.mjs --browser "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --json
node checks/motion.mjs --help
```

| Suite | What it checks |
| --- | --- |
| `ui`, `controls` | Settings layout, calibration, routes and phrase controls |
| `settings` | Export, import, reload, browser restart, migration, reset and storage failures |
| `regression` | Seeded frames against archived 0.8.0 in the same browser |
| `accessibility`, `fallback` | Simulated touch, reduced motion and WebGL 1 without linear filtering |
| `audio` | Synthetic pulses and isolated live-mode probes. Each pulse can match one event within 80 ms. The report lists signed timing errors, misses and extras. |
| `motion`, `pacing` | Motion at 30, 60 and 120 Hz, with separate counts for frames and audio polls |
| `gpu` | Frames with equal amounts of ink, tracer motion, echo decay, frame times and trail texture memory |

`ui` and `settings` can save PNGs. `--json` writes one report. Exit code `0` means success, `1` means a test or runtime failure and `2` means invalid arguments or browser discovery failure. Rerun a failed suite with `--only`. If discovery fails, supply the executable path with `--browser`.

Small-canvas GPU timings include readback, not presentation. These tests do not measure device power, live sound-to-screen latency or listener preference.

</details>

### Optional: test live system audio

**System audio includes other apps and notifications.** Mute anything private first. Use audio you have permission to analyze. You control playback. The CLI does not record audio or video, take screenshots or switch to your microphone.

For a guided test, run this in an interactive terminal:

```sh
node checks/motion.mjs --system-audio --guided
```

1. Choose a passage while sharing is off. Start playback and press `Enter`.
2. In the browser picker, choose **Entire Screen**, enable **Share system audio** and confirm within 45 seconds.
3. Keep Fluidly visible and leave the controls alone for 10 seconds. Sharing stops before the guide explains the results and prompts for the next passage.

| Test | Suggested passage | Watch for |
| --- | --- | --- |
| Bursts | The opening beat of Michael Jackson’s *Billie Jean* | Separate splashes on drum hits |
| Flow | The opening strings of Barber’s *Adagio for Strings* | Movement that carries through a held note |
| Hybrid | A passage of Massive Attack’s *Teardrop* with vocals over drums | A steady current that turns on hits |

Press `Q` then `Enter` at a prompt to quit. During a test, cancel the picker or select **Stop sharing**. Add `--json` to send the report to stdout and keep instructions on stderr.

For a single approval and three consecutive 10-second tests, start playback before running:

```sh
node checks/motion.mjs --system-audio --json
```

<details>
<summary>Interpret the live results</summary>

Each phase reports audio polls, polls above the signal threshold and the 95th percentile of frame intervals. Bursts and Hybrid count detected attacks. Flow and Hybrid report the fraction of frames with an active current.

A silent, interrupted or canceled phase is not a pass. The CLI turns off random idle bursts and respects your system’s reduced motion preference. The phases use different passages. The results do not measure missed beats, playback latency or musical quality.

Do not combine `--system-audio` with `--only`, `--clip` or `--screenshots`. For a repeatable comparison, use a local clip instead.

</details>

### Optional: compare local audio clips

Use short files you have permission to analyze. Replace the example filenames with your own:

```sh
node checks/motion.mjs --clip "bass.wav" --clip "quiet-to-loud.wav" --json
```

The browser decodes each whole file in memory and silently replays up to the first five seconds. It processes files in order without streaming, capturing or saving audio. Reports identify clips by number. Use `--clip` separately from `--only` and `--screenshots`.

<details>
<summary>Compare the eight runs for each clip</summary>

Each clip runs through Bursts, Flow, Hybrid on all five paths, then Hybrid with modulation, color response, tracers and echo together. Try contrasting passages such as quiet vocals, rapid percussion or a sudden change in volume.

- Compare `events` with known attacks and `flowActiveFraction` with sustained notes.
- Use `meanRgbChange` to compare visible changes. White areas (`whiteFraction`) can hide detail.
- `synchronizedP95Ms` includes GPU readback, not decoding or presentation.

A pass means replay finished without errors. It does not establish musical accuracy.

</details>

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
