# Fluidly

A fluid simulation you can play with in your browser.

[Open Fluidly](https://vrc-staples.github.io/Fluidly/) · [Download the HTML][html] · [Frame-Rust wallpaper][wallpaper]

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
- To use Fluidly offline, open the downloaded HTML file in your browser.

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

The [browser decides which sources offer audio](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia). The table is a guide, not a list of tested devices. Fluidly’s Chrome tests used simulated audio sources, not live sharing on each platform.

Audio presets change how the fluid moves, not what you hear. **Flow** follows sustained sounds. **Bursts** reacts to sudden changes. **Quiet boost** brings out softer sounds. You can also adjust the bass, midrange and treble separately.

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

Flow with stereo test pulses

![Blue and violet currents move inward from opposite sides.](demos/flow.gif)

</details>

## Desktop wallpaper

If you use [Frame-Rust](https://github.com/aliumutidiz/frame-rust), extract the [wallpaper ZIP][wallpaper] and add the folder as a web wallpaper. Keep `index.html` and `project.json` together.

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

[html]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.8.0/Fluidlyv0.8.0.html
[wallpaper]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.8.0/Fluidly-Frame-Rust-v0.8.0.zip
