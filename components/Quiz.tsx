'use client';
import { useEffect, useState } from 'react';
import { bounce, say, speakTime, wobble } from '@/lib/fx';
import { Guide, useGuide } from './Guide';
import GamePage from './GamePage';

export type Choice = { id: string; name: string; el: React.ReactNode };
export type Round = {
  prompt: string;                    // spoken at the start, after a miss, and when teddy is tapped
  choices: Choice[];
  right: (c: Choice) => boolean;
  need?: number;                     // right taps that finish the round (default 1): "find all the circles"
  hint?: React.ReactNode;            // shown above the choices: a shadow, a scene, a stitched outline…
  praise?: (c: Choice) => string;    // said after each right tap (default "Yes! <name>!")
  done?: string;                     // said after the last right tap (default: the praise)
  grid?: number;                     // lay choices out in a grid of this many columns, rather than one row
};

// The shared "teddy asks, you tap" engine. A miss wobbles and repeats the question; nothing is ever lost.
// Each game supplies next(), which builds a fresh round (and can look at the previous one to avoid repeats).
export default function Quiz({ category, next }: { category: string; next: (prev: Round | null) => Round }) {
  const [round, setRound] = useState<Round | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const guide = useGuide();
  const need = round?.need ?? 1;
  const won = found.length >= need;

  const advance = (prev: Round | null) => { setRound(next(prev)); setFound([]); };
  // Rounds are random, so build them client-side only (avoids hydration mismatch).
  useEffect(() => advance(null), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (round) say(round.prompt); }, [round]);

  function tap(c: Choice, el: HTMLElement) {
    if (!round || won || found.includes(c.id)) return; // taps during the "Yes!" pause mustn't queue extra rounds
    if (!round.right(c)) {
      wobble(el);
      guide.react('hmm');
      say(round.prompt);
      return;
    }
    bounce(el);
    guide.react('yay');
    const now = [...found, c.id];
    setFound(now);
    const last = now.length >= need;
    const line = last && round.done ? round.done : (round.praise?.(c) ?? `Yes! ${c.name}!`);
    say(line);
    if (last) setTimeout(() => advance(round), speakTime(line));
  }

  return (
    <GamePage category={category} guide={<Guide {...guide} onTap={() => round && say(round.prompt)} />}>
      {round && <>
        {round.hint && <div className="hint">{round.hint}</div>}
        <div className={`choices${round.grid ? ' grid' : ''}`} style={{ '--cols': round.grid } as React.CSSProperties}>
          {round.choices.map(c => (
            <button key={c.id} className={`patch${found.includes(c.id) ? ' done' : ''}`} aria-label={c.name}
              onClick={e => tap(c, e.currentTarget)}>{c.el}</button>
          ))}
        </div>
      </>}
    </GamePage>
  );
}
