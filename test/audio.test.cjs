/* SPDX-License-Identifier: AGPL-3.0-only */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { gunzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');
const dsp = require('../source/dsp.js');
const { version } = require('../package.json');

test('standalone HTML contains the correct version, CSP hashes and complete decoder', () => {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  assert.ok(html.includes(`>v${version}</small>`));
  assert.equal(/\/\*__[A-Z0-9_]+__\*\/|<script[^>]*\bsrc=/i.test(html), false);
  const policy = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(policy, /connect-src 'none'/);
  assert.doesNotMatch(policy, /'unsafe-inline'/);
  const blocks = [...html.matchAll(/<(script|style)>([\s\S]*?)<\/\1>/g)];
  assert.equal(blocks.length, 4);
  for (const [, , content] of blocks) {
    assert.ok(policy.includes(`'sha256-${createHash('sha256').update(content).digest('base64')}'`));
  }
  const data = html.match(/id="audio-decoder-wasm">([A-Za-z0-9+/=]+)<\/script>/)[1];
  const decoded = gunzipSync(Buffer.from(data, 'base64'));
  assert.ok(decoded.equals(fs.readFileSync(require.resolve('@ffmpeg/core/wasm'))));
});

test('gain without leveling preserves channels and leaves input unchanged', async () => {
  const input = [Float32Array.of(0.25, -0.5), Float32Array.of(0, 0.125)];
  const result = await dsp.process(input, 44100, { gain: 2, limiterEnabled: false });
  assert.deepEqual(result.channels, [Float32Array.of(0.5, -1), Float32Array.of(0, 0.25)]);
  assert.equal(input[0][0], 0.25);
});

test('limiter, voice and leveling keep output bounded; cancellation interrupts processing', async () => {
  const samples = new Float32Array(88200).map((_, i) => Math.sin(i / 17));
  const settings = { gain: 4, balanceEnabled: true, voiceEnabled: true };
  const result = await dsp.process([samples], 44100, settings);
  assert.ok(result.analysis.peak > 0 && result.analysis.peak <= 0.985001);
  let stop = false;
  await assert.rejects(dsp.process([samples], 44100, settings, {
    yield() { stop = true; }, cancelled: () => stop
  }), { name: 'AbortError' });
});

test('WAV size, bit depth and mono samples', async () => {
  for (const bits of [16, 24]) {
    const wav = Buffer.from(await dsp.encodeWav([Float32Array.of(-1, 0, 1)], 44100, bits));
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
    assert.equal(wav.readUInt16LE(34), bits);
    assert.equal(wav.length, 44 + 3 * bits / 8);
    assert.equal(wav.readIntLE(44, bits / 8), -(2 ** (bits - 1)));
  }
});
