const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const wobble = (el: Element) => calm() || el.animate(
  [{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(0)' }],
  400);

export const bounce = (el: Element) => calm() || el.animate(
  [{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
  { duration: 400, easing: 'ease-out' });

export function say(text: string) {
  speechSynthesis.cancel(); // newest prompt wins, so mashing doesn't queue up a backlog of speech
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.85;
  u.pitch = 1.2;
  speechSynthesis.speak(u);
}

// Roughly how long a spoken line takes, so the next prompt doesn't cut it off.
export const speakTime = (text: string) => Math.max(1600, text.length * 70);

/** "a house", "an ice cream" */
export const an = (word: string) => `${/^[aeiou]/i.test(word) ? 'an' : 'a'} ${word}`;

export const shuffle = <T,>(a: readonly T[]) => [...a].sort(() => Math.random() - 0.5);
export const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
export const sample = <T,>(a: readonly T[], n: number) => shuffle(a).slice(0, n);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** A random item that isn't `not` (so the same answer never comes up twice in a row). */
export const pickOther = <T,>(a: readonly T[], not?: T) => pick(a.filter(x => x !== not));
/** n distinct items that include `must`, shuffled. */
export const withAnswer = <T,>(a: readonly T[], must: T, n: number) => shuffle([must, ...sample(a.filter(x => x !== must), n - 1)]);
