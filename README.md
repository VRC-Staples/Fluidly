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

Drag your mouse or swipe to stir the fluid. Open **Settings → Looks** to change the colors, physics or lighting.

- Press `P` to pause or resume. You can still draw while paused.
- Press `Space` to add a burst of color.
- To use Fluidly offline, open the downloaded HTML file in your browser.

## Audio (optional)

Select **Sync audio** to make the fluid react to sound. In the browser picker, choose a tab or screen and turn on audio sharing. System audio can include other apps and notifications.

Select **Stop sharing** to disconnect. If you closed the prompt, use **Settings → Show audio sync** to bring it back.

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

[html]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.6.0/Fluidlyv0.6.0.html
[wallpaper]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.6.0/Fluidly-Frame-Rust-v0.6.0.zip
