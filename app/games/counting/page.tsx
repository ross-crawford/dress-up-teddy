'use client';
import { useEffect, useState } from 'react';
import { bounce, say } from '@/lib/fx';
import { Felt, THINGS } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

const PLURAL: Record<string, string> = { apple: 'apples', duck: 'ducks', star: 'stars', car: 'cars', banana: 'bananas', fish: 'fish' };
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

// Tap each thing once; each tap sews a number badge onto it and says the number.
// After the last: "3! 3 apples!", then a new round.
export default function Counting() {
  const [round, setRound] = useState<{ n: number; thing: string } | null>(null);
  const [tapped, setTapped] = useState<number[]>([]);
  const guide = useGuide();

  const next = (lastN = 0) => {
    setRound({ n: pick([1, 2, 3, 4, 5].filter(n => n !== lastN)), thing: pick(Object.keys(THINGS)) });
    setTapped([]);
  };
  useEffect(() => next(), []);

  const total = () => round && `${round.n}! ${round.n} ${round.n === 1 ? round.thing : PLURAL[round.thing]}!`;

  function tap(i: number, el: HTMLElement) {
    if (!round || tapped.includes(i)) return;
    const count = tapped.length + 1;
    setTapped([...tapped, i]);
    bounce(el);
    if (count < round.n) return say(String(count));
    guide.react('yay');
    say(total()!);
    setTimeout(() => next(round.n), 2500);
  }

  return (
    <GamePage category="numbers" guide={<Guide {...guide} onTap={() => say(tapped.length ? String(tapped.length) : "Let's count!")} />}>
      <div className="count" aria-live="polite">{tapped.length || ''}</div>
      {round && (
        <div className="choices">
          {Array.from({ length: round.n }, (_, i) => {
            const at = tapped.indexOf(i);
            return (
              <button key={`${round.thing}${round.n}-${i}`} aria-label={PLURAL[round.thing]} className={`patch${at >= 0 ? ' done' : ''}`}
                onClick={e => tap(i, e.currentTarget)}>
                <Felt>{THINGS[round.thing]}</Felt>
                {at >= 0 && <span className="badge">{at + 1}</span>}
              </button>
            );
          })}
        </div>
      )}
    </GamePage>
  );
}
