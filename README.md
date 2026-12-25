# Fluidly

**[Launch Fluidly](https://vrc-staples.github.io/Fluidly/)** · [Download v0.3.0 for offline use](https://github.com/VRC-Staples/Fluidly/releases/download/v0.3.0/Fluidlyv0.3.0.html) · [Frame-Rust wallpaper ZIP](https://github.com/VRC-Staples/Fluidly/releases/download/v0.3.0/Fluidly-Frame-Rust-v0.3.0.zip)

Open `Fluidlyv0.3.0.html` in a WebGL browser with hardware acceleration enabled. If you are viewing the source on GitHub, download the HTML first. Everything runs locally, without a build step or external runtime dependencies.

Drag or swipe to stir the fluid. Click or tap the canvas to tuck the audio prompt away. Use **Settings** at the bottom right to explore the presets. The controls hide when idle. **P** or **Pause** freezes motion but still lets you paint. Press **Space** with the canvas active for a burst. **Fullscreen** is available in browsers that support it.

## Choose a look

- **Presets:** Select a look by category, move through the 50 looks with the arrows, or choose **Random**. **Reset** restores the Original visual settings. Changing presets refreshes the dye without replacing your background, audio preferences or performance settings.
- **Fluid motion and Colors:** Tune diffusion, pressure, vorticity and burst radius. Use a custom color range to blend between two endpoints. Manual changes mark the look as edited.
- **Lighting:** Enable **Studio lighting** for exposure, emission, saturation, contrast and optional Reinhard tone mapping. Keep **Shading** on for directional color, ambient light, surface depth, highlights and rim light. Set specular to zero for a matte finish. Bloom and screen-space sunrays work independently of studio lighting.
- **Background:** Choose a solid color or **Load custom background**. Pick a local PNG, JPEG or WebP (up to 16 MiB, 32 megapixels and 8192 pixels per side). Selecting another image replaces it after decoding. Cancel or an invalid file leaves the previous image in place. Choose Contain, Cover, Fill or Original size. Opacity blends the image into the solid color; **Remove** releases it. Images are not uploaded or saved between browser sessions.
- **Performance:** The profiles set dye and simulation resolutions (short edge): Power saver 256/64, Balanced 512/128, High 1024/128 and Ultra 1024/256. Change either value to customize. Lower fluid quality first on slower devices, disable bloom or sunrays to skip those passes, or cap the frame rate. Touch devices start at 512/128. High refresh rates and frame limits depend on the browser and display.

## Preset catalogue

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

The last five presets change the size of bass, midrange and treble bursts without changing your audio sensitivity.

## Use with Frame-Rust

Import the separate `Fluidly-Frame-Rust-v0.3.0.zip` as a web wallpaper, or extract it and add the folder containing `project.json` and `index.html`. Keep the files together. Opening only the HTML does not supply the host's property panel.

Frame-Rust controls playback, render scale and frame pacing. Turn on interactive input in Frame-Rust for pointer effects. Its native stereo spectrum replaces the browser audio picker. No browser controls appear in wallpaper mode. **Random bursts when quiet** keeps the wallpaper moving during silence; turn it off for sound and pointer input only.

- Choose **Preset** in Frame-Rust's properties. Presets set the visual parameters together. The host editor shows its saved values, not a live readback of the preset. Non-default saved individual settings override a preset on startup. Reset the wallpaper properties to clear old overrides. Use the host's FPS limit for wallpaper playback.
- For a personal background, put the image inside the installed wallpaper folder and enter a relative path such as `images/shore.jpg` in **Image path in wallpaper folder**. Clear the field to remove it. Frame-Rust's Windows editor uses a text field, not a native file picker. Absolute paths, parent traversal and network URLs are not supported. Keep personal images out of packages you share.

## React to system audio

On Windows, use desktop Chrome or Edge with system audio sharing enabled. The simulation works without audio on touch devices and in browsers that restrict sharing.

The browser asks for screen access to capture system sound. The page immediately stops the video track and analyzes the audio locally. Only grant access if you want the page to receive system audio.

1. Select one or more bands: **Bass**, **Mids** or **Treble**.
2. Choose **Enable Audio**.
3. In the browser prompt, select **Entire screen** and turn on **Share system audio**.
4. Choose **Share** to start the audio response.
5. To end capture, choose **Stop sharing**.

## Origins and credits

Fluidly is an independent fork of [rocksdanister’s WebGL Fluid Simulation](https://github.com/rocksdanister/WebGL-Fluid-Simulation), based on [Fluids v6 for Lively](https://github.com/rocksdanister/WebGL-Fluid-Simulation/releases/tag/v6). Pavel Dobryakov developed the [original WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation).

The single-file adaptation adds browser controls, touch input, stereo band analysis, presets, custom lighting and local backgrounds. It also adapts the simulation and display shaders.

### Third-party notices

The HTML includes the upstream [MIT license](https://github.com/rocksdanister/WebGL-Fluid-Simulation/blob/v6/LICENSE). Keep the copyright and permission notice with all copies or substantial portions of the upstream software. The dithering texture is the only bundled image.

| Asset | Credit and terms |
| --- | --- |
| Dithering texture | Christoph Peters, [Free blue noise textures](https://momentsingraphics.de/BlueNoise.html). `js/LDR_LLL1_0.png` matches `Data/64_64/LDR_LLL1_0.png` in the [original archive](https://momentsingraphics.de/Media/BlueNoise/FreeBlueNoiseTextures.zip). [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/legalcode). |

### MIT License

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

## Versioning

Fluidly follows Semantic Versioning (`MAJOR.MINOR.PATCH`) independently of Fluids v6. For each release, replace the standalone `FluidlyvMAJOR.MINOR.PATCH.html`, update the download references and Frame-Rust package, and add a [changelog](CHANGELOG.md) entry. GitHub Pages builds the root page from that single file. The launch URL stays the same.

- **Patch:** Fix bugs or make minor corrections.
- **Minor:** Add features or enhancements that preserve compatibility.
- **Major:** Introduce breaking changes or mark the first stable release at `1.0.0`.
