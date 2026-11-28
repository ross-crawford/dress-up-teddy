// Small synthesised sounds (notes, pops) via Web Audio. No audio files needed.
let ctx: AudioContext | null = null;

function ac() {
  ctx ??= new AudioContext();
  if (ctx.state !== 'running') ctx.resume();
  return ctx;
}

/** One soft note; `at` is a delay in seconds so tunes can be scheduled ahead. */
export function tone(f0: number, { f1 = f0, dur = 0.5, type = 'triangle' as OscillatorType, at = 0, vol = 0.3 } = {}) {
  const c = ac(), t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const pop = () => tone(420, { f1: 1200, dur: 0.12, type: 'sine', vol: 0.35 });
export const boing = () => tone(300, { f1: 160, dur: 0.25, type: 'sine', vol: 0.25 });
export const chime = () => [660, 880, 1320].forEach((f, i) => tone(f, { at: i * 0.09, dur: 0.4, vol: 0.2 }));
