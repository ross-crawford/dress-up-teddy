'use client';
import { useEffect, useState } from 'react';
import { bounce, say } from '@/lib/fx';

const THINGS = [
  { icon: '🍎', many: 'apples' }, { icon: '🦆', many: 'ducks' }, { icon: '⭐', many: 'stars' },
  { icon: '🚗', many: 'cars' }, { icon: '🍌', many: 'bananas' }, { icon: '🐟', many: 'fish' },
];
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

// Tap each thing once; each tap says the next number. After the last: "3 apples!", then a new round.
export default function Counting() {
  const [round, setRound] = useState<{ n: number; thing: (typeof THINGS)[number] } | null>(null);
  const [tapped, setTapped] = useState<number[]>([]);

  const next = (lastN = 0) => {
    const ns = [1, 2, 3, 4, 5].filter(n => n !== lastN);
    setRound({ n: pick(ns), thing: pick(THINGS) });
    setTapped([]);
  };
  useEffect(() => next(), []);

  if (!round) return null;

  function tap(i: number, el: HTMLElement) {
    if (!round || tapped.includes(i)) return;
    const count = tapped.length + 1;
    setTapped([...tapped, i]);
    bounce(el);
    if (count < round.n) return say(String(count));
    say(`${count}! ${count} ${count === 1 ? round.thing.many.replace(/s$/, '') : round.thing.many}!`);
    setTimeout(() => next(round.n), 2500);
  }

  return (
    <main className="game">
      <div className="count" aria-live="polite">{tapped.length || ''}</div>
      <div className="choices">
        {Array.from({ length: round.n }, (_, i) => (
          <button key={`${round.thing.icon}${round.n}-${i}`} aria-label={round.thing.many} className={tapped.includes(i) ? 'done' : ''}
            onClick={e => tap(i, e.currentTarget)}>{round.thing.icon}</button>
        ))}
      </div>
    </main>
  );
}
