# Third-party notices

Original application code is licensed under AGPL-3.0-only. This does not replace the licenses of the following unmodified components.

## Pixie Dust notification sound

- Source: [The Android Open Source Project — pixiedust.ogg](https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/data/sounds/notifications/pixiedust.ogg).
- License: [Apache-2.0](licenses/Apache-2.0.txt), as specified for `frameworks_notifications_sounds` in [AOSP's audio package](https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/data/sounds/Android.bp).
- `source/pixiedust.ogg` is embedded unchanged alongside the license in the standalone HTML. The demo repeats the decoded sound at three different volume levels in memory.
- SHA-256: `e325e573e3e5d66c4ea3b6b33dcc5fbde30d849632aadf958cec0e5662f025dd`.

## FFmpeg WebAssembly

- Package: `@ffmpeg/core` 0.12.10, single-thread UMD build.
- Files: `dist/umd/ffmpeg-core.js` and `dist/umd/ffmpeg-core.wasm`, embedded in `index.html`. The WebAssembly binary is stored as gzip + Base64 and restored in memory.
- License: GPL-2.0-or-later. See [licenses/ffmpeg-GPL-2.0.txt](licenses/ffmpeg-GPL-2.0.txt).
- Project and build sources: https://github.com/ffmpegwasm/ffmpeg.wasm
- Version source: https://github.com/ffmpegwasm/ffmpeg.wasm/tree/%40ffmpeg/core%400.12.10
- Upstream FFmpeg: https://ffmpeg.org/
- Exact npm distribution: https://registry.npmjs.org/@ffmpeg/core/-/core-0.12.10.tgz

FFmpeg is a trademark of Fabrice Bellard, originator of the FFmpeg project. FFmpeg and the ffmpeg.wasm project are independent of this application.

## lamejs / LAME

- Package: `@breezystack/lamejs` 1.2.7.
- File: `dist/lamejs.iife.js`, embedded in the audio worker in `index.html`.
- License: [LGPL-3.0](licenses/lamejs-LGPL-3.0.txt) with [GPL-3.0](licenses/GPL-3.0.txt). See also the original [LAME license](licenses/lame-LGPL-2.0.txt) and [distribution notice](licenses/lamejs-LICENSE.txt).
- Source: https://github.com/shijinyu/lamejs/tree/1fb0ef5fa177413107e2e107d054a9b994e3f79c (based on https://github.com/zhuker/lamejs)
- LAME project: https://lame.sourceforge.net/
- Exact npm distribution: https://registry.npmjs.org/@breezystack/lamejs/-/lamejs-1.2.7.tgz

No modifications have been made to the distributed third-party JavaScript or WebAssembly binaries.
