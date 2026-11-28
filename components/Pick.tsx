'use client';
import { useEffect, useState } from 'react';
import { bounce, say, shuffle, wobble } from '@/lib/fx';

type Item = { name: string; el: React.ReactNode };

// "Find the X" round: 3 choices, a spoken prompt, wobble + repeat on a miss, never-ending rounds.
export default function Pick({ items, prompt, hint }: {
  items: Item[];
  prompt: (name: string) => string;
  hint?: (item: Item) => React.ReactNode;
}) {
  const [round, setRound] = useState<{ choices: Item[]; target: Item; won?: boolean } | null>(null);

  // Rounds are random, so build them client-side only (avoids hydration mismatch).
  const next = (prev?: Item) => {
    const choices = shuffle(items).slice(0, 3);
    const pool = choices.filter(c => c !== prev);
    setRound({ choices, target: pool[Math.floor(Math.random() * pool.length)] });
  };
  useEffect(() => next(), []); // eslint-disable-line react-hooks/exhaustive-deps
  // Keyed on choices (new each round), so marking a round won doesn't re-speak the prompt.
  useEffect(() => { if (round) say(prompt(round.target.name)); }, [round?.choices]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!round) return null;
  const { choices, target } = round;

  function tap(c: Item, el: HTMLElement) {
    if (round!.won) return; // taps during the "Yes!" pause mustn't queue extra rounds
    if (c !== target) {
      wobble(el);
      say(prompt(target.name));
      return;
    }
    bounce(el);
    say(`Yes! ${c.name}!`);
    setRound({ ...round!, won: true });
    setTimeout(() => next(target), 1500);
  }

  return (
    <main className="game">
      <button className="prompt" aria-label="Say it again" onClick={() => say(prompt(target.name))}>
        {hint ? hint(target) : '🔊'}
      </button>
      <div className="choices">
        {choices.map(c => (
          <button key={c.name} aria-label={c.name} onClick={e => tap(c, e.currentTarget)}>{c.el}</button>
        ))}
      </div>
    </main>
  );
}
