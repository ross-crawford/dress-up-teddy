import { CLIPS } from './data.js';

let ctx, master, current, volume = 0.8;
const buffers = {};

// Must run inside a user gesture (browsers block audio until then).
export function unlock() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);
    for (const name of CLIPS) {
      fetch(`audio/${name}.mp3`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b))
        .then(buf => { buffers[name] = buf; }).catch(() => {});
    }
  }
  if (ctx.state !== 'running') ctx.resume();
}

export function setVolume(v) {
  volume = v;
  if (master) master.gain.value = v;
}

// One voice at a time: a new sound fades out the previous one, so mashing never stacks into noise.
export function play(name) {
  if (!ctx) return;
  if (current) current.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
  current = ctx.createGain();
  current.connect(master);
  if (buffers[name]) {
    const src = ctx.createBufferSource();
    src.buffer = buffers[name];
    src.connect(current);
    src.start();
  } else {
    (SYNTH[name] || SYNTH.pop)(current);
  }
}

function tone(out, { type = 'sine', f = [440], at = 0, dur = 0.15, vol = 0.4 }) {
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f[0], t);
  f.slice(1).forEach((x, i, a) => o.frequency.linearRampToValueAtTime(x, t + dur * (i + 1) / a.length));
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(out, { at = 0, dur = 0.5, vol = 0.4, type = 'bandpass', freq = 1000, attack = 0.02 }) {
  const t = ctx.currentTime + at, buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = buf;
  filter.type = type;
  filter.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter).connect(g).connect(out);
  src.start(t);
}

const SYNTH = {
  pop: o => tone(o, { f: [500, 1100], dur: 0.12 }),
  off: o => tone(o, { f: [950, 380], dur: 0.16 }),
  giggle: o => [0, 1, 2, 3, 4].forEach(i =>
    tone(o, { type: 'triangle', f: [700 + i * 60, 950 + i * 60], at: i * 0.11, dur: 0.08, vol: 0.3 })),
  splash: o => {
    noise(o, { dur: 0.7, freq: 1500 });
    [0.15, 0.3, 0.45].forEach((at, i) => tone(o, { f: [400 + i * 150, 900 + i * 150], at, dur: 0.08, vol: 0.2 }));
  },
  yawn: o => tone(o, { type: 'triangle', f: [300, 520, 480, 180], dur: 1.6, vol: 0.35 }),
  snore: o => noise(o, { dur: 1.4, freq: 250, type: 'lowpass', vol: 0.3, attack: 0.6 }),
};
