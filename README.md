> [!WARNING]
> This is very much in beta and might be buggy here and there (but hope you have a good experience!).

<p align="center">
  <img src="public/screenrecordr.png" alt="Screenrecordr Logo" width="64" />
  <br />
  <br />
  <a href="https://github.com/RareJosh/Screenrecordr">
    <img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki" />
  </a>
  &nbsp;
  <a href="https://discord.gg/yAQQhRaEeg">
    <img src="https://img.shields.io/discord/pHAUbcqNd?logo=discord&label=Discord&color=5865F2" alt="Join Discord" />
  </a>
</p>

# <p align="center">Screenrecordr</p>

<p align="center"><strong>Screenrecordr is your creator-first alternative to Screen Studio, built on top of OpenScreen.</strong></p>

Screenrecordr is being reshaped into a premium Softorino recording app for demos, tutorials, team updates, and course creation. It starts from the OpenScreen codebase, but the product direction is now centered on webcam-first recording, guided setup, and polished post-record editing.

Screen Studio is still the quality bar for clarity and polish, but Screenrecordr is not trying to be a 1:1 clone. The goal is a warmer, more guided Softorino app that makes screen, webcam, microphone, and system-audio recording feel obvious.

This repository remains MIT-licensed. You can use it, modify it, and distribute it under the terms of the license.

<p align="center">
	<img src="public/preview3.png" alt="Screenrecordr App Preview 3" style="height: 320px; margin-right: 12px;" />
	<img src="public/preview4.png" alt="Screenrecordr App Preview 4" style="height: 320px; margin-right: 12px;" />
</p>

## Core Features
- Record your whole screen or specific windows.
- Add Automatic zooms or manual zooms (customizable depth levels).
- Record microphone audio and system audio capture.
- Customize the duration and position of zooms however you please.
- Crop video recordings to hide parts.
- Choose between wallpapers, solid colors, gradients or a custom background.
- Motion blur for smoother pan and zoom effects.
- Add annotations (text, arrows, images).
- Trim sections of the clip.
- Customize speed at different segments.
- Export in different aspect ratios and resolutions.

## Installation

Download the latest installer for your platform from the [GitHub Releases](https://github.com/RareJosh/Screenrecordr/releases) page.

### macOS

If you encounter issues with macOS Gatekeeper blocking the app (since it does not come with a developer certificate), you can bypass this by running the following command in your terminal after installation:

```bash
xattr -rd com.apple.quarantine /Applications/Screenrecordr.app
```

Note: Give your terminal Full Disk Access in **System Settings > Privacy & Security** to grant you access and then run the above command.

After running this command, proceed to **System Preferences > Security & Privacy** to grant the necessary permissions for "screen recording" and "accessibility". Once permissions are granted, you can launch the app.

### Linux

Download the `.AppImage` file from the releases page. Make it executable and run:

```bash
chmod +x Screenrecordr-Linux-*.AppImage
./Screenrecordr-Linux-*.AppImage
```

You may need to grant screen recording permissions depending on your desktop environment.

**Note:** If the app fails to launch due to a "sandbox" error, run it with --no-sandbox:
```bash
./Screenrecordr-Linux-*.AppImage --no-sandbox
```

### Limitations

System audio capture relies on Electron's [desktopCapturer](https://www.electronjs.org/docs/latest/api/desktop-capturer) and has some platform-specific quirks:

- **macOS**: Requires macOS 13+. On macOS 14.2+ you'll be prompted to grant audio capture permission. macOS 12 and below does not support system audio (mic still work).
- **Windows**: Works out of the box.
- **Linux**: Needs PipeWire (default on Ubuntu 22.04+, Fedora 34+). Older PulseAudio-only setups may not support system audio (mic should still works).

## Built with
- Electron
- React
- TypeScript
- Vite
- PixiJS
- dnd-timeline

---

_I'm new to open source, idk what I'm doing lol. If something is wrong please raise an issue 🙏_

## Contributing

Contributions are welcome! If you’d like to help out or see what’s currently being worked on, take a look at the open issues in this repository and the project docs under `docs/references/` to understand the current direction.

## License

This project is licensed under the [MIT License](./LICENSE). By using this software, you agree that the authors are not liable for any issues, damages, or claims arising from its use.
