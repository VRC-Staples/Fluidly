# Fluidly

Draw in moving color with a mouse or your fingertips. Fluidly is a WebGL fluid simulation that runs in one HTML file. You can also let sound drive the currents or use Fluidly as a desktop wallpaper.

**[Launch Fluidly](https://vrc-staples.github.io/Fluidly/)** · [Download offline HTML][html] · [Download Frame-Rust wallpaper][wallpaper] · [What changed in v0.5.0](CHANGELOG.md)

<details open>
<summary>Flowing silk in motion · collapse to hide the animation</summary>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="demos/silk.png">
    <img src="demos/silk.gif" width="500" alt="A figure-eight stroke pulls pink and blue dye into pale, pearly curls.">
  </picture>
  <br>
  <sub>Bitcrush palette · Flowing silk physics · Pearlescent lighting</sub>
</p>

</details>

[Controls](#start-drawing) · [Presets](#mix-a-look) · [Audio](#sync-with-audio) · [Wallpaper](#use-fluidly-as-a-wallpaper) · [Help](#troubleshooting) · [Credits](#origins-and-credits)

## Start drawing

Open the [live demo](https://vrc-staples.github.io/Fluidly/) in a browser with WebGL and hardware acceleration. For offline use, save [Fluidlyv0.5.0.html][html] and open the file in your browser. You do not need a server, a build step or an audio connection.

Drag across the canvas or swipe with one or more fingers. Try a slow figure eight, then cut back through the trail. To keep drawing without sound, close **Sync audio** with **×**.

| To do this | Use this control |
| --- | --- |
| Bring back hidden controls | Move the pointer, tap the canvas or press `Tab`. |
| Freeze the flow and keep painting | Press `P` or select **Pause**. Repeat to resume. |
| Add a burst of dye | Press `Space` with the canvas active. |
| Adjust the scene | Open **Settings** at the bottom right. Press `Esc` to close it. |
| Fill the screen | Select **Fullscreen** where your browser supports it. |

## Mix a look

In **Settings → Looks**, choose one of 50 complete looks. Use the arrows to browse, or select **Random**. Then change one layer at a time:

| Layer | What changes | Try this |
| --- | --- | --- |
| Palette | The colors of the dye already on screen and new strokes | Switch from **Acid Circuit** to **Magma Seam** without changing the motion. |
| Physics | How quickly the fluid moves, curls and fades | Compare **Viscous ink** with **Turbulent currents** using the same stroke. |
| Lighting | How light and shadow reveal the shape of the flow | Set **Transition (s)** to 0. Pause a swirl and compare **Soft ambient** with **Liquid metal**. |

**Follow look** restores one layer. **Mix** picks a new combination of all three. **Reset** restores Original without changing your background, audio or performance preferences.

Set **Transition (s)** to 0 for an instant switch or up to 20 for a gradual blend. A new selection starts from the current blend. Pausing also freezes the blend.

<details>
<summary>Watch a palette change (animated GIF)</summary>

![Green and gold swirls warm to copper and cool to blue while the same curls drift across the canvas.](demos/palette.gif)

The scene uses Weightless smoke and Soft ambient. Only the palette changes, from Acid Circuit to Magma Seam to Glacier Glass. The three GIFs use frames from Fluidly with a short crossfade at each loop.

</details>

<details>
<summary>Browse all 50 looks, seven physics presets and six lighting presets</summary>

| Category | Presets |
| --- | --- |
| Neon & cyberpunk | Bitcrush, Acid Circuit, Ultraviolet Grid, Sodium Arcade, Cryo Terminal |
| Fire, lava & plasma | Magma Seam, Wildfire, Blue Torch, Iron Cinders, Fusion Coil |
| Ocean, water & ice | Clear Lagoon, Glacier Glass, Breakwater, Abyssal Tide, Sunlit Shoal |
| Space & cosmic | Orion Veil, Pulsar Wake, Eclipse Halo, Comet Dust, Quasar Core |
| Aurora & atmosphere | Boreal Curtain, Polar Crown, Nacre Clouds, Storm Shelf, Amber Inversion |
| Metallic & reflective | Mercury Spill, Old Brass, Verdigris, Titanium Ribbon, Liquid Bronze |
| Pastel gradients | Peach Porcelain, Lilac Milk, Mint Sorbet, Rosewater, Apricot Sky |
| Smoke, ink & paint | Chimney Silk, Indigo Wash, Wet Gouache, Oxblood Ink, Chalk Plume |
| Dark & minimalist | Graphite Fold, Black Jade, Coal Ember, Midnight Slate, Sepia Shadow |
| Audio & experimental | Subwoofer Bloom, Hi-Hat Spray, Tape Echo, Staccato Vellum, Phase Split |

The five audio looks vary burst size by band when Physics follows the look. Their palettes alone change only the colors.

- Physics: Viscous ink, Weightless smoke, Flowing silk, Turbulent currents, Delicate wisps, Underwater and Energetic vortices.
- Lighting: Soft ambient, Pearlescent, Liquid metal, Bioluminescence, Raking light and Deep shadows.

For finer control, expand **Fluid motion**, **Colors** or **Lighting**. Enable **Studio lighting** to adjust exposure, saturation and tone mapping. Enable **Shading** for directional highlights, reflections and rim light.

</details>

## Sync with audio

Audio is optional. For system sound, use desktop Chrome or Edge on Windows. Touch devices and browsers without audio sharing still support drawing.

The browser uses its screen-sharing picker for sound. Share a single tab if you only want Fluidly to receive that tab’s audio. System audio can include other apps and notifications. Fluidly stops the video track immediately and analyzes the sound locally. It does not record or upload the stream.

1. If you closed the prompt, select **Settings → Show audio sync**. This only restores the button.
2. Select **Sync audio** at the top of the canvas.
3. Choose a tab with audio, or choose **Entire screen** and enable **Share system audio**.
4. Select **Share**. To disconnect, select **Stop sharing** on the canvas or in Settings.

In **Settings → Audio**, choose **Bursts** for sharp attacks or **Flow** for sustained movement. In Flow, bass drives broad swells, midrange draws arcs and treble adds fine ripples. Increase **Smoothing** for a slower onset or **Release** for a longer tail.

Set **Bass**, **Midrange** or **Treble** to 0% to mute that band. The browser can remember your response settings, but it cannot reuse a sharing grant.

<details>
<summary>Watch Flow respond to stereo test pulses (silent GIF)</summary>

![Blue, green and violet currents spread from opposite sides as alternating pulses push the dye inward.](demos/flow.gif)

This capture uses the wallpaper audio input with test values for the three bands, Turbulent currents and Soft ambient. The GIF contains no sound.

</details>

## Use Fluidly as a wallpaper

The [wallpaper ZIP][wallpaper] contains only `index.html` and `project.json`. Install [Frame-Rust](https://github.com/aliumutidiz/frame-rust) separately.

1. Extract the ZIP into its own folder.
2. Add that folder as a web wallpaper in Frame-Rust. Opening the HTML alone skips the property panel.
3. In Frame-Rust, choose **Complete look** and any layer overrides. Enable interactive input for pointer effects.

Frame-Rust supplies stereo audio, playback controls, render scale and frame pacing. The browser toolbar stays hidden. Turn off **Random bursts when quiet** for sound and pointer input only.

Saved slider overrides take priority over presets. If a look seems unchanged, reset the wallpaper properties. The host displays its saved values, not a live readout of the blend.

## Backgrounds and performance

In **Settings → Setup**, choose a solid color or **Load custom background**. Use a local PNG, JPEG or WebP up to 16 MiB, 32 megapixels and 8,192 pixels per side. Choose **Contain** to keep the whole image or **Cover** to fill the canvas. **Remove** returns to the solid color. Fluidly does not upload the image or save it between browser sessions.

For a wallpaper, put the image inside the installed wallpaper folder. Enter a relative path such as `images/shore.jpg` in **Image path in wallpaper folder**. Clear the field to remove it. Do not redistribute personal images with the package.

For slower devices, start with **Power saver**. The profile sets the dye and simulation resolutions in pixels along the shorter edge. Frame limits are separate from resolution.

| Profile | Dye | Simulation |
| --- | ---: | ---: |
| Power saver | 256 | 64 |
| Balanced | 512 | 128 |
| High | 1024 | 128 |
| Ultra | 1024 | 256 |

## Troubleshooting

| Symptom | What to try |
| --- | --- |
| The browser shows HTML source. | Download the [standalone file][html] rather than opening the GitHub source view. |
| The canvas stays blank. | Enable hardware acceleration and restart a WebGL-capable browser. |
| Sync is missing. | Try **Settings → Show audio sync** on a supported desktop browser. In Frame-Rust, use the host controls. |
| Sound produces no movement. | Resume playback. Share the source again with audio enabled. Raise reaction intensity and at least one band above zero. |
| Motion stutters. | Lower **Fluid quality** first. Disable bloom or sunrays, or set a 30 FPS limit. In wallpaper mode, use the host’s frame limit. |

If the problem continues, [open an issue](https://github.com/VRC-Staples/Fluidly/issues). Include your browser or Frame-Rust version, operating system, selected look and steps to reproduce it. Leave private audio and screen content out of the report.

## Origins and credits

Fluidly is an independent fork of [rocksdanister’s WebGL Fluid Simulation](https://github.com/rocksdanister/WebGL-Fluid-Simulation), based on [Fluids v6 for Lively](https://github.com/rocksdanister/WebGL-Fluid-Simulation/releases/tag/v6). Pavel Dobryakov developed the [original WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation).

The single-file adaptation adds browser controls, touch input, stereo band analysis, presets, custom lighting and local backgrounds. It also adapts the simulation and display shaders.

### Third-party notices

The HTML includes the upstream [MIT license](https://github.com/rocksdanister/WebGL-Fluid-Simulation/blob/v6/LICENSE). Keep the copyright and permission notice with all copies or substantial portions of the upstream software. The dithering texture is the only bundled image.

| Asset | Credit and terms |
| --- | --- |
| Dithering texture | Christoph Peters, [Free blue noise textures](https://momentsingraphics.de/BlueNoise.html). `js/LDR_LLL1_0.png` matches `Data/64_64/LDR_LLL1_0.png` in the [original archive](https://momentsingraphics.de/Media/BlueNoise/FreeBlueNoiseTextures.zip). [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/legalcode). |

<details>
<summary>MIT license text</summary>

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

[html]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.5.0/Fluidlyv0.5.0.html
[wallpaper]: https://github.com/VRC-Staples/Fluidly/releases/download/v0.5.0/Fluidly-Frame-Rust-v0.5.0.zip
