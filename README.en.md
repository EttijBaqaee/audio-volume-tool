# <picture><source media="(prefers-color-scheme: dark)" srcset="screenshots/icon-dark.svg"><img src="screenshots/icon.svg" alt="" width="32" height="32" align="absmiddle" /></picture> Online Audio Volume Booster · 1.0.2

[![简体中文](https://img.shields.io/badge/简体中文-Readme-lightgrey)](README.md) [![English](https://img.shields.io/badge/English-Current-blue)](README.en.md)

Online Audio Volume Booster is a single HTML file that works offline. Turn up an entire recording or even out the levels of two speakers. Compare the result with the original in your browser, then export an MP3 or WAV.

**[Download the standalone HTML (v1.0.2, 14.09 MB)](https://github.com/EttijBaqaee/audio-volume-tool/releases/download/v1.0.2/audio-volume-tool-v1.0.2.html)** · [All releases](https://github.com/EttijBaqaee/audio-volume-tool/releases)

- **Volume adjustment:** set the gain from 50% to 400%. Peak protection is on by default.
- **Volume leveling:** choose Gentle, Standard, or Strong to reduce differences between quiet and loud passages.
- **Highlight voice:** reduce low-frequency rumble in lectures, interviews, and meetings.
- **Preview:** seek on the waveform, switch between the original and processed audio, and compare peak and RMS levels.
- **Offline use:** one HTML file includes the encoders and decoders, Chinese and English controls, and light and dark themes.

**Quick navigation**

- **Overview:** [Release notes](#release-1-0-2) · [Interface preview](#section-1)
- **Use the tool:** [Quick start](#section-2) · [Volume and voice settings](#section-3) · [Formats and export](#section-4)
- **Maintenance:** [Build from source](#section-5) · [Troubleshooting](#section-6)
- **Legal:** [License](#section-7) · [Privacy notice](#section-8) · [Disclaimer](#section-9)

<a id="release-1-0-2"></a>

## What's new in 1.0.2

- **AOSP notification sound:** the built-in demo now uses the Android Open Source Project's Pixie Dust notification sound instead of the previous synthetic tones. It plays three times over nine seconds—soft, loud, then medium—so leveling still offers a clear quiet-versus-loud comparison.
- **Offline license:** the original recording and Apache 2.0 license are embedded in the standalone page, with updated [third-party notices](THIRD_PARTY_NOTICES.md).

<a id="release-1-0-1"></a>

## What's new in 1.0.1

- **Waveform seeking:** drag with a mouse or finger. Release to resume at the new position, or stay paused if playback was paused.
- **Volume and export:** volume now changes in 1% steps so the applied gain matches the number you enter. MP3 exports from low sample rates now use the selected bitrate.
- **Layout and themes:** the level analysis fits narrow screens. The header and browser tab icons follow the active theme.

<a id="release-1-0-0"></a>

## What's new in 1.0.0

- **A 67.6% smaller download.** Compressing the embedded FFmpeg decoder reduced the HTML file from 43.35 MB to 14.05 MB. Only formats the browser cannot decode natively require the extra decompression step.
- **Faster previews.** The tool copies less audio data and skips leveling calculations when leveling is off. This version also updates the MP3 encoder and improves export progress and cancellation.
- **Version and interface.** The title now shows the version. Status messages and logs are shorter. The build produces the entire page from locked dependencies.

<a id="section-1"></a>

## Interface preview

<p align="center">
  <img src="screenshots/en-dark.png" alt="Dark-mode interface showing the demo waveform, original and processed levels, volume controls, and export options" width="100%" />
</p>

[English, light mode](screenshots/en-light.png) · [Chinese, light mode](screenshots/zh-light.png) · [Chinese, dark mode](screenshots/zh-dark.png)

<a id="section-2"></a>

## Quick start

1. Download the `.html` asset from [Releases](https://github.com/EttijBaqaee/audio-volume-tool/releases) and open it in a modern browser. You don't need Node.js or the source archive.
2. Drop one audio file onto the page or select **Load demo**. The nine-second demo plays the Android Open Source Project’s **Pixie Dust** chime three times: soft, loud, then medium.
3. Set the volume to **100%**, select **Enable leveling**, and choose **Standard**. Click or drag the waveform to seek. Switch between **Original audio** and **Processed audio** to hear how the quiet and loud passages change.
4. Adjust the volume to taste, select the format and quality, then choose **Process & download**. If the download doesn't start, select **Download again**.

<a id="section-3"></a>

## Volume and voice settings

| Recording | Starting point | What to listen for |
| --- | --- | --- |
| Quiet throughout | 150% volume, leveling off | Check the loudest passage and reduce gain if it distorts. |
| Two speakers at different levels | 100% volume, Standard leveling | Try Strong if the quieter speaker is still hard to hear. |
| Speech with low rumble | Turn on Highlight voice | Turn it off if voices sound too thin. |
| Music that just needs to be quieter | Below 100%, leveling and Highlight voice off | Listen for the original contrast between soft and loud passages. |

When both controls are on, the tool levels individual passages before applying gain to the whole recording. Peak protection is on by default. Peak shows the highest instantaneous level, while RMS helps compare average signal levels.

<a id="section-4"></a>

## Formats and export

Input formats include MP3, WAV, WMA, OGG, M4R, M4A, AAC, FLAC, AIFF, Opus, APE, AC3, AMR, and WebM. Decoding depends on the codec inside the file. The tool processes one file at a time and mixes multichannel audio down to stereo.

| Format | Quality | Best for |
| --- | --- | --- |
| MP3 | 128, 192 (default), or 320 kbps | Smaller files for sharing or mobile playback |
| WAV | 16-bit or 24-bit PCM | Further editing without another round of lossy encoding |

<a id="section-5"></a>

## Build from source

Run these commands in the repository root with Node.js 22 or later:

```sh
npm ci --ignore-scripts
npm run build
```

The build reads the version from [package.json](package.json) and generates [index.html](index.html). To preserve an existing page, replace the second command with `node source/build.cjs output.html`. For static hosting, serve just the generated HTML.

<a id="section-6"></a>

## Troubleshooting

**Why is a file smaller than 100 MiB still too large?**

The input limit is 100 MiB, but decoded PCM has a separate 384 MiB limit. A long recording can exceed that limit even when the compressed file is small. Split it into shorter sections first.

**Why do some files take longer to open?**

The browser tries native decoding first. If that fails, the tool decompresses and starts FFmpeg. This requires WebAssembly and `DecompressionStream`. The embedded decoder has a 120-second timeout. If it times out, try a shorter clip.

**Why are loud passages louder when I only want to hear quiet speech?**

The default 150% volume boosts the whole recording. Set it to 100%, turn on leveling alone, and compare the same stretch of dialogue again.

<a id="section-7"></a>

## License

Original code: [AGPL-3.0-only](LICENSE). The Pixie Dust chime is licensed under [Apache-2.0](licenses/Apache-2.0.txt). See [third-party notices](THIRD_PARTY_NOTICES.md) for the recording, FFmpeg and lamejs / LAME sources and licenses.

<a id="section-8"></a>

## Privacy notice

This project does not include telemetry, behavioral analytics, advertising, or centralized reporting to the authors. It does not automatically upload selected audio, audio content, file names, processing logs, or exported files to the authors or third parties. Audio processing does not depend on a server, requires no account, and does not request microphone or recording permissions.

Selected audio is read through the browser's local file interface. Decoding, volume adjustment, leveling, voice enhancement, and encoding run in memory in the current page and its local processing workers. Formats that native browser decoding cannot handle use the embedded FFmpeg WebAssembly decoder. Its virtual file system resides in memory, rather than on an author's or deployer's server. Exported files are saved to the user's device through the browser's download function; their destination, download history, and related behavior depend on the browser and the user's settings.

The project does not write audio or page processing logs to persistent browser storage. **Clear audio** releases the page's references to the current audio and export. Processing logs can be removed separately with **Clear log**. Closing the page terminates processing workers and releases page resources. Releasing memory is not secure erasure. The project cannot control operating system swap space, browser caches, crash recovery, extensions, device backups, or files already downloaded. Users are responsible for protecting their devices and managing original files, downloads, and any backups.

The current page does not automatically make external API requests. All required styles, scripts, the MP3 encoder, and format decoders are included in a single HTML file. Its content security policy uses `connect-src 'none'` to block network connections from the page and its processing workers. Browser language and color-scheme preferences are read through local browser APIs. Only manually selected language and theme preferences are stored in browser `localStorage`; they are not used for cross-site tracking. The project does not set session cookies.

Opening the local HTML file requires no network connection. When the page is hosted on a static website, the browser must request it from that website. Hosting platforms, reverse proxies, or their logging systems may therefore receive the visitor's public IP address, request time, and ordinary HTTP request information. The default page does not upload audio with these requests. Following an external link such as **Source code** opens GitHub or the relevant site, which can receive ordinary visit information and is governed by its own privacy policies. This notice describes the default behavior of the current repository code. Modified versions, browser extensions, or third-party deployments may behave differently.

<a id="section-9"></a>

## Disclaimer

This project is intended for audio volume adjustment, volume leveling, and speech clarity enhancement. Users should process only audio they own or are lawfully authorized to use, and are responsible for ensuring that its use, modification, export, distribution, and subsequent processing comply with applicable laws, relevant agreements, and the scope of the rights holder's authorization. This project does not grant additional permission to reproduce, adapt, or distribute other people's works, use another person's voice, or process another person's personal information.

This project is provided **"as is."** To the extent permitted by applicable law, the authors and contributors make no express or implied warranties, including warranties of merchantability, fitness for a particular purpose, or non-infringement. They do not guarantee that the software is free of defects, compatible with every format or device, or capable of achieving any particular loudness, audio quality, or voice enhancement result. Volume leveling and **Highlight voice** may change the original dynamics and timbre; they are not substitutes for professional mastering, vocal separation, or comprehensive noise removal.

Users and deployers are responsible for assessing and accepting the risks of processing, configuring, operating, and maintaining the project. These include audio distortion, clipping, changes to audio quality or metadata, inability to read or export files, resource exhaustion, an unresponsive browser, data loss, and effects on devices, hearing, or other operations. Keep the original files and preview processed audio at a low device volume. To the maximum extent permitted by applicable law, the authors and contributors are not liable for losses arising from the use, modification, distribution, deployment, or inability to use this project. Liability that cannot lawfully be excluded or limited remains unaffected.

Third-party code, audio materials, and services remain subject to their original licenses and terms of use. This project does not guarantee their availability, accuracy, or security. Modified versions, derivative projects, and third-party hosting services are the responsibility of their respective providers and must not be represented as endorsed or warranted by the original authors.

When using, modifying, distributing, or providing a modified version as a network service, comply with the applicable requirements of the GNU AGPLv3. These include retaining relevant notices, providing corresponding source code, and, where applicable, offering users who interact remotely an opportunity to obtain the corresponding source code of the modified version. This statement adds no restrictions beyond the license and does not reduce the rights it grants. Licensing, warranty, and liability terms are governed by the license and applicable law.
