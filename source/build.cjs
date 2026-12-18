/* SPDX-License-Identifier: AGPL-3.0-only */
const fs = require('node:fs');
const path = require('node:path');
const { gzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');
const { version } = require('../package.json');
const output = path.resolve(process.argv[2] || path.join(__dirname, '../index.html'));
const read = name => fs.readFileSync(path.resolve(__dirname, name), 'utf8').replace(/\r\n?/g, '\n');
const script = source => source.replace(/<\/script/gi, '<\\/script');
const hash = content => `'sha256-${createHash('sha256').update(content).digest('base64')}'`;
const wasm = fs.readFileSync(require.resolve('@ffmpeg/core/wasm'));
const icon = file => 'data:image/svg+xml,' + encodeURIComponent(read('../screenshots/' + file).trim());
const parts = {
  VERSION: version,
  ICON_LIGHT: icon('icon.svg'),
  ICON_DARK: icon('icon-dark.svg'),
  CSS: read('styles.css'),
  THEME: script(read('theme.js')),
  I18N: script(read('i18n.js')),
  APP: script(read('app.js')),
  DEMO: fs.readFileSync(path.join(__dirname, 'pixiedust.ogg')).toString('base64'),
  DEMO_LICENSE: script(read('../licenses/Apache-2.0.txt')),
  WORKER: script([read('dsp.js'), read(require.resolve('@breezystack/lamejs')), read('worker.js')].join('\n')),
  DECODER: script([read(require.resolve('@ffmpeg/core')), read('decoder.js')].join('\n')),
  WASM: gzipSync(wasm, { level: 9 }).toString('base64')
};
parts.SCRIPTS = [parts.THEME, parts.I18N, parts.APP].map(hash).join(' ');
parts.STYLE = hash(parts.CSS);
const html = read('template.html').replace(/\/\*__([A-Z0-9_]+)__\*\//g, (_, name) => {
  if (!Object.hasOwn(parts, name)) throw new Error(`Unknown template marker: ${name}`);
  return parts[name];
});
fs.writeFileSync(output, html, 'utf8');
console.log(JSON.stringify({ output, version, bytes: Buffer.byteLength(html), wasmBytes: wasm.length }));
