// Zero-dependency Node.js master audio mixer reproducing build_audio.py mix curves
// Uses existing assets/audio/tts/line_*.wav, assets/audio/sfx/*.wav & raw/music_bg.mp3
// Preserves src/audio_data.json timings & lip-sync untouched!

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WS = path.resolve(__dirname, '..');
const SR = 48000;
const DURATION = 64.0;
const TOTAL_N = Math.round(DURATION * SR);

const CLIP_STARTS = {
  '01': [0.45, 'narrator'],
  '02': [4.65, 'pouya'],
  '03': [8.55, 'boss'],
  '04': [12.75, 'narrator'],
  '05': [19.00, 'narrator'],
  '06': [24.65, 'narrator'],
  '07': [31.10, 'narrator'],
  '08': [40.65, 'pouya'],
  '09': [45.80, 'boss'],
  '10': [51.15, 'pouya'],
  '11': [56.95, 'narrator'],
};

const SFX_EVENTS = [
  [0.05, 'alarm_ring', 0.0, 0.75],
  [0.15, 'phone_vibrate', 0.35, 0.70],
  [4.32, 'record_scratch', 0.0, 0.60],
  [4.55, 'phone_pickup', 0.1, 0.75],
  [5.70, 'sparkle_chime', -0.2, 0.65],
  [8.42, 'whoosh_fast', 0.0, 0.60],
  [11.98, 'eye_pop_boing', 0.0, 0.85],
  [12.52, 'radar_ping', 0.0, 0.75],
  [13.20, 'whoosh_fast', -0.2, 0.55],
  [14.35, 'zip_pop', 0.1, 0.70],
  [15.70, 'zip_pop', -0.1, 0.70],
  [17.10, 'whoosh_heavy', 0.2, 0.65],
  [18.78, 'whoosh_fast', 0.0, 0.65],
  [19.05, 'running_patter', 0.0, 0.50],
  [21.15, 'notif_fail', -0.25, 0.75],
  [24.10, 'whoosh_heavy', 0.25, 0.65],
  [25.55, 'slowmo_drop', 0.0, 0.80],
  [27.20, 'cat_meow', 0.35, 0.80],
  [28.50, 'clock_tick', -0.2, 0.65],
  [30.82, 'door_burst', -0.3, 0.75],
  [31.15, 'tire_skid', 0.1, 0.65],
  [36.15, 'sparkle_chime', 0.0, 0.70],
  [40.42, 'door_burst', -0.2, 0.60],
  [43.00, 'record_scratch', 0.0, 0.85],
  [44.95, 'cricket_chirp', 0.25, 0.75],
  [50.35, 'cricket_chirp', 0.25, 0.60],
  [52.20, 'twitch_bloop', 0.0, 0.80],
  [56.72, 'whoosh_fast', 0.0, 0.55],
  [60.55, 'thud_faceplant', 0.0, 0.90],
  [62.15, 'msg_ding', 0.25, 0.80],
  [63.20, 'outro_rimshot', 0.0, 0.85],
];

function readWavMono(filePath) {
  const buf = fs.readFileSync(filePath);
  // Find 'fmt ' and 'data' chunks
  let offset = 12;
  let channels = 2;
  let dataStart = -1;
  let dataSize = 0;
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === 'fmt ') {
      channels = buf.readUInt16LE(offset + 10);
    } else if (id === 'data') {
      dataStart = offset + 8;
      dataSize = size;
      break;
    }
    offset += 8 + size + (size % 2);
  }
  if (dataStart < 0) throw new Error(`Invalid WAV: ${filePath}`);
  const frameCount = Math.floor(dataSize / (2 * channels));
  const out = new Float32Array(frameCount);
  for (let i = 0; i < frameCount; i++) {
    let sum = 0;
    for (let c = 0; c < channels; c++) {
      sum += buf.readInt16LE(dataStart + (i * channels + c) * 2) / 32768.0;
    }
    out[i] = sum / channels;
  }
  return out;
}

function readWavStereo(filePath) {
  const buf = fs.readFileSync(filePath);
  let offset = 12;
  let dataStart = -1;
  let dataSize = 0;
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === 'data') {
      dataStart = offset + 8;
      dataSize = size;
      break;
    }
    offset += 8 + size + (size % 2);
  }
  const n = Math.floor(dataSize / 4);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    L[i] = buf.readInt16LE(dataStart + i * 4) / 32768.0;
    R[i] = buf.readInt16LE(dataStart + i * 4 + 2) / 32768.0;
  }
  return [L, R];
}

function writeWavStereo(filePath, L, R) {
  const n = L.length;
  const dataBytes = n * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);

  for (let i = 0; i < n; i++) {
    const vl = Math.max(-0.98, Math.min(0.98, L[i]));
    const vr = Math.max(-0.98, Math.min(0.98, R[i]));
    buf.writeInt16LE(Math.round(vl * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(vr * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(filePath, buf);
}

const voiceL = new Float32Array(TOTAL_N);
const voiceR = new Float32Array(TOTAL_N);

for (const [key, [startT, speaker]] of Object.entries(CLIP_STARTS)) {
  const mono = readWavMono(path.join(WS, 'assets', 'audio', 'tts', `line_${key}.wav`));
  const i0 = Math.round(startT * SR);
  const i1 = Math.min(TOTAL_N, i0 + mono.length);
  const pan = speaker === 'boss' ? -0.15 : 0.0;
  const gL = Math.cos(((pan + 1) * Math.PI) / 4) * 1.15;
  const gR = Math.sin(((pan + 1) * Math.PI) / 4) * 1.15;
  for (let i = i0; i < i1; i++) {
    const s = mono[i - i0];
    voiceL[i] += s * gL;
    voiceR[i] += s * gR;
  }
}

const sfxL = new Float32Array(TOTAL_N);
const sfxR = new Float32Array(TOTAL_N);

for (const [t0, name, pan, gain] of SFX_EVENTS) {
  const mono = readWavMono(path.join(WS, 'assets', 'audio', 'sfx', `${name}.wav`));
  const i0 = Math.round(t0 * SR);
  const i1 = Math.min(TOTAL_N, i0 + mono.length);
  const gL = Math.cos(((pan + 1) * Math.PI) / 4) * gain;
  const gR = Math.sin(((pan + 1) * Math.PI) / 4) * gain;
  for (let i = i0; i < i1; i++) {
    const s = mono[i - i0];
    sfxL[i] += s * gL;
    sfxR[i] += s * gR;
  }
}

// Decode background music to temporary 48kHz stereo WAV via ffmpeg
const musicTmp = path.join(WS, 'assets', 'audio', 'raw', 'music_bg_48k.wav');
execFileSync('ffmpeg', [
  '-y', '-i', path.join(WS, 'assets', 'audio', 'raw', 'music_bg.mp3'),
  '-t', String(DURATION), '-ac', '2', '-ar', String(SR), musicTmp,
], { stdio: 'ignore' });
const [mL, mR] = readWavStereo(musicTmp);
fs.unlinkSync(musicTmp);

// Voice ducking moving average (0.15s window)
const win = Math.round(0.15 * SR);
const halfW = Math.floor(win / 2);
const prefix = new Float64Array(TOTAL_N + 1);
for (let i = 0; i < TOTAL_N; i++) {
  prefix[i + 1] = prefix[i] + Math.max(Math.abs(voiceL[i]), Math.abs(voiceR[i]));
}

const outL = new Float32Array(TOTAL_N);
const outR = new Float32Array(TOTAL_N);

for (let i = 0; i < TOTAL_N; i++) {
  const t = i / SR;
  const a = Math.max(0, i - halfW);
  const b = Math.min(TOTAL_N, i + halfW);
  const duck = (prefix[b] - prefix[a]) / (b - a);
  const duckGain = Math.max(0.38, Math.min(1.0, 1.0 - duck * 3.8));

  let mCurve = 0.28;
  if (t >= 12.5 && t < 35.5) mCurve = 0.34;
  if (t >= 43.0 && t < 56.75) mCurve = 0.0;
  else if (t >= 56.75 && t < 56.85) mCurve = ((t - 56.75) / 0.10) * 0.34;
  else if (t >= 56.85 && t < 63.1) mCurve = 0.34;
  else if (t >= 63.1) mCurve = Math.max(0, (1 - (t - 63.1) / 0.9) * 0.34);

  const ml = i < mL.length ? mL[i] * mCurve * duckGain : 0;
  const mr = i < mR.length ? mR[i] * mCurve * duckGain : 0;

  const rawL = voiceL[i] * 1.05 + sfxL[i] * 0.90 + ml;
  const rawR = voiceR[i] * 1.05 + sfxR[i] * 0.90 + mr;
  outL[i] = Math.max(-0.97, Math.min(0.97, Math.tanh(rawL * 0.92) / 0.92));
  outR[i] = Math.max(-0.97, Math.min(0.97, Math.tanh(rawR * 0.92) / 0.92));
}

const outPath = path.join(WS, 'assets', 'audio', 'master_mix.wav');
writeWavStereo(outPath, outL, outR);
console.log(`Master mix written: ${outPath} (${(fs.statSync(outPath).size / 1048576).toFixed(2)} MB)`);
