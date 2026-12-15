# 在线音频音量增强器

简体中文 | [English](README.en.md)

用新版浏览器打开 [index.html](index.html) 即可离线处理音频。整个工具只有一个 HTML 文件，约 14 MB。

![中文浅色界面](screenshots/zh-light.png)

[深色界面](screenshots/zh-dark.png) · [英文界面](screenshots/en-light.png)

## 使用

1. 拖入音频，或点击「载入示例」。
2. 调整音量（50%–400%），按需开启三档均衡或「突出人声」。峰值保护默认开启。
3. 点击波形定位，切换原始与处理后音频试听，查看峰值和 RMS 电平。
4. 导出 MP3（128 / 192 / 320 kbps）或 WAV（16 / 24 位 PCM）。

支持 MP3、WAV、WMA、OGG、M4R、M4A、AAC、FLAC、AIFF、Opus、APE、AC3、AMR、WebM 等。单文件上限 100 MiB，解码后 PCM 上限 384 MiB。多声道混合为立体声。

浏览器优先使用原生解码器，遇到不支持的格式再解压并启动内置 FFmpeg。此步骤需要 WebAssembly 和 `DecompressionStream`，超时为 120 秒。

## 从源码构建

在仓库根目录使用 Node.js 22 或更高版本：

```sh
npm ci --ignore-scripts
npm run build
npm test
```

构建脚本从锁定的依赖生成 `index.html`，无需旧版页面。标题旁的版本号取自 `package.json`。指定其他输出路径可运行 `node source/build.cjs output.html`。

## 许可证

原创代码采用 [AGPL-3.0-only](LICENSE)。FFmpeg 和 lamejs / LAME 的版本、源码和许可证见[第三方声明](THIRD_PARTY_NOTICES.md)。
