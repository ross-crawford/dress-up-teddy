'use client';
import { useEffect, useState } from 'react';
import { bounce, say, shuffle, wobble } from '@/lib/fx';
import { Guide, useGuide } from './Guide';
import GamePage from './GamePage';

type Item = { name: string; el: React.ReactNode };

// "Find the X" round: 3 choices, a spoken prompt, wobble + repeat on a miss, never-ending rounds.
export default function Pick({ category, items, prompt, hint }: {
  category: string;
  items: Item[];
  prompt: (name: string) => string;
  hint?: (item: Item) => React.ReactNode;
}) {
  const [round, setRound] = useState<{ choices: Item[]; target: Item; won?: boolean } | null>(null);
  const guide = useGuide();

  // Rounds are random, so build them client-side only (avoids hydration mismatch).
  const next = (prev?: Item) => {
    const choices = shuffle(items).slice(0, 3);
    const pool = choices.filter(c => c !== prev);
    setRound({ choices, target: pool[Math.floor(Math.random() * pool.length)] });
  };
  useEffect(() => next(), []); // eslint-disable-line react-hooks/exhaustive-deps
  // Keyed on choices (new each round), so marking a round won doesn't re-speak the prompt.
  useEffect(() => { if (round) say(prompt(round.target.name)); }, [round?.choices]); // eslint-disable-line react-hooks/exhaustive-deps

  const repeat = () => round && say(prompt(round.target.name));

  function tap(c: Item, el: HTMLElement) {
    if (!round || round.won) return; // taps during the "Yes!" pause mustn't queue extra rounds
    if (c !== round.target) {
      wobble(el);
      guide.react('hmm');
      repeat();
      return;
    }
    bounce(el);
    guide.react('yay');
    say(`Yes! ${c.name}!`);
    setRound({ ...round, won: true });
    setTimeout(() => next(round.target), 1600);
  }

  return (
    <GamePage category={category} guide={<Guide {...guide} onTap={repeat} />}>
      {round && <>
        {hint && <div className="hint">{hint(round.target)}</div>}
        <div className="choices">
          {round.choices.map(c => (
            <button key={c.name} className="patch" aria-label={c.name} onClick={e => tap(c, e.currentTarget)}>{c.el}</button>
          ))}
        </div>
      </>}
    </GamePage>
  );
}
