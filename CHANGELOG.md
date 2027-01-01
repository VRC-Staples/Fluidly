# Changelog

Fluidly follows [Semantic Versioning](https://semver.org/) independently of Fluids v6.
This log uses [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Dates refer to public releases in UTC.

## [Unreleased]

## [0.9.0] - 2027-01-01

### Added

- [Fluidly 0.9.0](Fluidlyv0.9.0.html) adds Hybrid response, five moving paths, five new audio presets, spectral attack detection and optional band readings.
- **Motion** settings for stereo width, display color, tap tempo, phrase recall and four editable modulation routes.
- Optional echo and tracers on WebGL 2, local swirl and a **Reduce motion** setting.
- Automatic browser-local settings, portable JSON import and export, and confirmed factory reset under **Setup**.
- A [testing CLI](README.md#automated-checks) with synthetic audio checks, local clip replay, screenshots and JSON reports.
- A [guided listening test](README.md#optional-test-live-system-audio) for Bursts, Flow and Hybrid that stops sharing between tests.
- A matching Frame-Rust package with host controls for the new presets, motion, trails and reduced motion.

### Compatibility

- Original Flow and Bursts presets remain available. [Archived 0.8.0](archive/Fluidlyv0.8.0.html) is unchanged. No new capture permissions; importing or resetting settings cancels pending requests without starting capture.
- Browser storage for local HTML files may not carry over between versions. Echo and tracers require WebGL 2. The base fluid still supports WebGL 1 with renderable half-float textures.

## [0.8.0] - 2026-12-25

This release includes the palette previews and presets from the local 0.7.0 build below.

### Added

- **Settings → Audio** lets you choose system audio, a browser tab, an app window or a microphone where supported.
- **Switch** changes the input without clearing the fluid. **Reconnect** requests the same type of input again.
- Settings shows when audio is silent, muted, interrupted or disconnected.
- Fluidly remembers the source type when local storage is available. It does not save sharing permissions.

### Changed

- **Sync system audio** once again opens the browser picker directly, regardless of the last source you used.
- When you share a tab’s audio, Fluidly asks the browser to keep the simulation in view.
- Fluidly avoids repeating the same low-frequency calculations and skips frequencies above the input’s upper limit.

### Known limitations

- The browser and operating system decide which sources can share audio. Phones may offer only the microphone.
- Minimized windows and background apps may not appear. Protected content may be silent.
- If the browser does not identify tab or app audio, Fluidly rejects the share rather than using system audio.

See [Audio sync and troubleshooting](README.md#audio-optional) for details.

## 0.7.0 (local build only)

[Archived HTML](archive/Fluidlyv0.7.0.html)

### Added

- Preview all 50 palettes in **Looks** before selecting one.
- Seven more physics presets and six more lighting presets, with controls for vertical lift and iridescence.
- Seven audio presets, quiet boost and adjustable burst spacing. You can also use a microphone on supported browsers.

### Changed

- You can cancel a pending audio connection. Loud sounds keep more of their variation.

## [0.6.0] - 2026-12-25

[Archived HTML](archive/Fluidlyv0.6.0.html)

### Added

- The GitHub icon in **Settings** opens the Fluidly repository in a new tab.
- You can open [older versions](archive/) or use the [main link](https://vrc-staples.github.io/Fluidly/) for the latest version.

## [0.5.0] - 2026-12-25

[Archived HTML](archive/Fluidlyv0.5.0.html)

This is the first public release since [0.3.0]. It includes the changes from the local 0.4.0 build below.

### Added

- You can dismiss **Sync audio** for the current visit and restore it with **Settings → Show audio sync**. Restoring the button does not request permission.
- **Stop sharing** is available both on the canvas and in Settings while audio is active.
- If all bands or the reaction intensity are at zero, **Sync audio** opens the relevant slider before it requests access.

### Changed

- The optional audio prompt sits at the top of the canvas. Drawing works immediately, without audio access.
- Settings groups the controls under **Looks**, **Audio** and **Setup**. Touch devices show Looks and Setup.
- The controls have larger touch targets, visible keyboard focus and an explicit close button. **Esc** returns focus to Settings.
- The toolbar skips its idle fade animation when the device requests reduced motion.

### Removed

- The startup prompt no longer contains frequency checkboxes. Use the Bass, Midrange and Treble sliders in **Audio** instead.

### Fixed

- At 30 FPS, the simulation now advances at the selected speed instead of dropping half the elapsed time at full speed.
- Connecting audio no longer resumes a paused scene.
- A late response from an old sharing request no longer interferes with a newer session.

## 0.4.0 (local build only)

### Added

- You can combine 50 palettes, seven physics presets and six lighting presets independently in the browser and Frame-Rust.
- The transition control blends changes over 0 to 20 seconds without clearing the dye. A new selection starts from the current blend.
- Flow adds continuous audio response with adjustable smoothing and release. Bursts remains available for sharp attacks.
- Fluid motion and lighting controls now include viscosity and reflections.

## [0.3.0] - 2026-12-25

[Archived HTML](archive/Fluidlyv0.3.0.html)

### Added

- Added 50 complete looks, palette editing, studio lighting and tone mapping.
- Added four performance profiles, frame limits and on-demand redraws while paused.
- Added a separate Frame-Rust wallpaper package with host controls and stereo audio input.

### Changed

- Local images with fit and opacity controls replaced the bundled mountain photo.
- The project name changed from FluidShaderTest to Fluidly. The [launch address](https://vrc-staples.github.io/Fluidly/) no longer includes a version number.

## [0.2.0] - 2026-12-25

[Archived HTML](archive/Fluidlyv0.2.0.html)

### Changed

- Background choices were a solid color or mountain fog. Black remained the default.

### Removed

- Removed the original tab icon, optional logo overlay and cloud photo.

## 0.1.0 (initial private build)

### Added

- Initial upload of the standalone WebGL simulation as FluidShaderTest.

[Unreleased]: https://github.com/VRC-Staples/Fluidly/compare/v0.9.0...HEAD
[0.9.0]: https://github.com/VRC-Staples/Fluidly/releases/tag/v0.9.0
[0.8.0]: https://github.com/VRC-Staples/Fluidly/releases/tag/v0.8.0
[0.6.0]: https://github.com/VRC-Staples/Fluidly/releases/tag/v0.6.0
[0.5.0]: https://github.com/VRC-Staples/Fluidly/releases/tag/v0.5.0
[0.3.0]: https://github.com/VRC-Staples/Fluidly/releases/tag/v0.3.0
[0.2.0]: https://github.com/VRC-Staples/Fluidly/commit/fef524a274eaaa3f6ca62ceb2dce1fe529e45456
