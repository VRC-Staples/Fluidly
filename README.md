# FluidShaderTest v0.2.0

**[Launch FluidShaderTest](https://vrc-staples.github.io/FluidShaderTest-Public/FluidShaderTestv0.2.0.html)** · [Download the standalone HTML](https://github.com/VRC-Staples/FluidShaderTest-Public/raw/refs/heads/main/FluidShaderTestv0.2.0.html)

FluidShaderTest is a WebGL fluid simulation that runs in a single HTML file. Drag a mouse or finger across the canvas to stir the colors. With optional system audio, bass, mids and treble trigger bursts of fluid.

## Run locally

Open `FluidShaderTestv0.2.0.html` in a browser with WebGL and graphics acceleration enabled. The file contains all scripts, shaders and images. You do not need to install packages, build the project or run a server.

| Control | Action |
| --- | --- |
| Drag or swipe | Move the fluid across the canvas. |
| `P` or **Pause** | Pause or resume the simulation. |
| `Space` | Add a burst of color when the canvas is active. |
| **Settings** | Adjust audio sensitivity, fluid motion and lighting. Choose a solid color or the mountain fog background. |
| **Fullscreen** | Enter or leave fullscreen mode where the browser supports it. |

## React to system audio

On Windows, use desktop Chrome or Edge with system audio sharing enabled. The simulation works without audio on touch devices and in browsers that restrict sharing.

The browser asks for screen access to capture system sound. The page immediately stops the video track and analyzes the audio locally. Only grant access if you want the page to receive system audio.

1. Select one or more bands: **Bass**, **Mids** or **Treble**.
2. Choose **Enable Audio**.
3. In the browser prompt, select **Entire screen** and turn on **Share system audio**.
4. Choose **Share** to start the audio response.
5. To end capture, choose **Stop sharing**.

## Origins and credits

FluidShaderTest is an independent fork of [rocksdanister’s WebGL Fluid Simulation](https://github.com/rocksdanister/WebGL-Fluid-Simulation), based on [Fluids v6 for Lively](https://github.com/rocksdanister/WebGL-Fluid-Simulation/releases/tag/v6). Pavel Dobryakov developed the [original WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation).

The single-file adaptation adds browser controls, touch input, system audio capture and stereo band analysis. It adapts the display, splat and advection shaders. The other 16 shader templates match v6 apart from whitespace.

### Third-party notices

The HTML includes the upstream [MIT license](https://github.com/rocksdanister/WebGL-Fluid-Simulation/blob/v6/LICENSE) and the credits for both embedded images. Keep the copyright and permission notice with all copies or substantial portions of the upstream software. The images have separate terms.

Both embedded images match the [Fluids v6 release](https://github.com/rocksdanister/WebGL-Fluid-Simulation/releases/download/v6/Fluids_v6.zip) files byte for byte.

| Asset | Credit and terms |
| --- | --- |
| Dithering texture | Christoph Peters, [Free blue noise textures](https://momentsingraphics.de/BlueNoise.html). `js/LDR_LLL1_0.png` matches `Data/64_64/LDR_LLL1_0.png` in the [original archive](https://momentsingraphics.de/Media/BlueNoise/FreeBlueNoiseTextures.zip). [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/legalcode). |
| Mountain background | Stephan Seeber, [Mountain Surrounded With Fog](https://www.pexels.com/photo/mountain-surrounded-with-fog-1772973/). [Pexels License](https://www.pexels.com/license/). |

The mountain photograph is part of the interactive simulation. The [Pexels terms](https://www.pexels.com/terms-of-service/) prohibit distributing it as a standalone image.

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

FluidShaderTest follows Semantic Versioning (`MAJOR.MINOR.PATCH`) independently of Fluids v6. For each release, update the version in this README, the HTML filename and the launch link. Add a matching entry at the top of the [changelog](CHANGELOG.md).

- **Patch:** Fix bugs or make minor corrections.
- **Minor:** Add features or enhancements that preserve compatibility.
- **Major:** Introduce breaking changes or mark the first stable release at `1.0.0`.
