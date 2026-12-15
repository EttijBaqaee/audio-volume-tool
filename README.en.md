# Online Audio Volume Booster

[简体中文](README.md) | English

Open [index.html](index.html) in a modern browser to process audio offline. The entire tool fits in one HTML file of about 14 MB.

![English interface](screenshots/en-light.png)

[Chinese, light mode](screenshots/zh-light.png) · [Chinese, dark mode](screenshots/zh-dark.png)

## Usage

1. Drop an audio file onto the page or select **Load demo**.
2. Set the volume (50%–400%). Optionally choose one of three leveling strengths or enable **Highlight voice**. Peak protection is on by default.
3. Click the waveform to seek, compare the original and processed audio, and check peak and RMS levels.
4. Export MP3 (128 / 192 / 320 kbps) or WAV (16 / 24-bit PCM).

Input formats include MP3, WAV, WMA, OGG, M4R, M4A, AAC, FLAC, AIFF, Opus, APE, AC3, AMR and WebM. The limits are 100 MiB per input file and 384 MiB of decoded PCM. Multichannel audio is mixed down to stereo.

The browser tries native decoding first. For unsupported formats, the page decompresses and starts the embedded FFmpeg decoder. This step requires WebAssembly and `DecompressionStream` and has a 120-second timeout.

## Build from source

Run these commands in the repository root with Node.js 22 or later:

```sh
npm ci --ignore-scripts
npm run build
npm test
```

The build generates `index.html` from locked dependencies and takes the version shown beside the title from `package.json`. No previous HTML file is needed. For a different output path, run `node source/build.cjs output.html`.

## License

Original code: [AGPL-3.0-only](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for FFmpeg and lamejs / LAME versions, sources and licenses.
