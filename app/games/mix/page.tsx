'use client';
import { useEffect, useState } from 'react';
import { bounce, say } from '@/lib/fx';
import { chime, pop } from '@/lib/sound';
import { Blob, Felt } from '@/components/felt';
import { Bowl } from '@/components/art';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Colour mixing: tap two paint pots and see (and hear) what they make. Free play; no wrong answers.
const POTS = { red: '#e53935', yellow: '#fdd835', blue: '#1e88e5', white: '#fffdf7' } as const;
type Pot = keyof typeof POTS;
const MIXES: Record<string, [string, string]> = {
  'red+yellow': ['orange', '#fb8c00'], 'blue+yellow': ['green', '#43a047'], 'blue+red': ['purple', '#8e24aa'],
  'red+white': ['pink', '#f48fb1'], 'blue+white': ['light blue', '#90caf9'], 'white+yellow': ['light yellow', '#fff59d'],
};
const mix = (a: Pot, b: Pot): [string, string] => (a === b ? [a, POTS[a]] : MIXES[[a, b].sort().join('+')]);
const INTRO = 'Tap two paint pots to mix them!';

export default function Mix() {
  const [a, setA] = useState<Pot | null>(null);
  const [b, setB] = useState<Pot | null>(null);
  const guide = useGuide();
  useEffect(() => say(INTRO), []);

  function tap(p: Pot, el: HTMLElement) {
    bounce(el);
    pop();
    if (!a || b) { setA(p); setB(null); say(`${p}, and…`); return; }
    setB(p);
    const [name] = mix(a, p);
    guide.react('yay');
    chime();
    say(a === p ? `${a} and ${p} make… ${a}!` : `${a} and ${p} make ${name}!`);
  }

  const result = a && b ? mix(a, b) : null;
  return (
    <GamePage category="colours" guide={<Guide {...guide} onTap={() => say(result ? `${a} and ${b} make ${result[0]}!` : INTRO)} />}>
      <div className="sum" aria-live="polite">
        <span className="slot">{a && <Blob color={POTS[a]} />}</span>
        <span className="op">+</span>
        <span className="slot">{b && <Blob color={POTS[b]} />}</span>
        <span className="op">=</span>
        <span key={`${a}${b}`} className={`bowl${result ? ' full' : ''}`} aria-label={result ? result[0] : 'empty bowl'}>
          <Felt><Bowl color={result ? result[1] : '#fff6e6'} /></Felt>
        </span>
      </div>
      <div className="choices">
        {(Object.keys(POTS) as Pot[]).map(p => (
          <button key={p} className="patch" aria-label={`${p} paint`} onClick={e => tap(p, e.currentTarget)}><Blob color={POTS[p]} /></button>
        ))}
      </div>
    </GamePage>
  );
}
