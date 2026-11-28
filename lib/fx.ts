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

export const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
