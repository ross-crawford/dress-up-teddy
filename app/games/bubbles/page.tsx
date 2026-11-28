'use client';
import { useEffect, useRef, useState } from 'react';
import { pick, say } from '@/lib/fx';
import { pop } from '@/lib/sound';
import { Felt } from '@/components/felt';
import { ALL_ANIMALS, BubbleArt } from '@/components/art';
import { SAYS } from '@/lib/animals';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Catching moving things: bubbles float up the page; pop them before they drift away.
// Some carry a little animal, which says hello when its bubble pops.
type Bubble = { id: number; x: number; size: number; dur: number; animal?: string };
type Burst = { id: number; x: number; y: number };
const MAX = 7;

export default function Bubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [popped, setPopped] = useState(0);
  const field = useRef<HTMLDivElement>(null), nextId = useRef(1);
  const guide = useGuide();

  useEffect(() => {
    say('Pop the bubbles!');
    const spawn = () => setBubbles(bs => bs.length >= MAX ? bs : [...bs, {
      id: nextId.current++,
      x: 12 + Math.random() * 76, // centre, % across
      size: 70 + Math.random() * 60,
      dur: 6 + Math.random() * 4,
      animal: Math.random() < 0.35 ? pick(Object.keys(SAYS)) : undefined,
    }]);
    spawn(); setTimeout(spawn, 400); setTimeout(spawn, 800);
    const t = setInterval(spawn, 1100);
    return () => clearInterval(t);
  }, []);

  function burst(b: Bubble, el: HTMLElement) {
    const f = field.current!.getBoundingClientRect(), r = el.getBoundingClientRect();
    const id = b.id;
    setBursts(xs => [...xs, { id, x: r.left - f.left + r.width / 2, y: r.top - f.top + r.height / 2 }]);
    setTimeout(() => setBursts(xs => xs.filter(x => x.id !== id)), 450);
    setBubbles(bs => bs.filter(x => x.id !== id));
    pop();
    const n = popped + 1;
    setPopped(n);
    if (b.animal) { guide.react('yay'); say(`A ${b.animal}! ${SAYS[b.animal]}!`); }
    else if (n % 10 === 0) { guide.react('yay'); say(`${n} bubbles! Wow!`); }
  }

  return (
    <GamePage category="fun" guide={<Guide {...guide} onTap={() => say('Pop the bubbles!')} />}>
      <div className="bubble-field" ref={field}>
        {bubbles.map(b => (
          <button key={b.id} className="bubble" aria-label={b.animal ? `bubble with a ${b.animal}` : 'bubble'}
            style={{ left: `${b.x}%`, width: b.size, animationDuration: `${b.dur}s` } as React.CSSProperties}
            onPointerDown={e => burst(b, e.currentTarget)}
            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && burst(b, e.currentTarget)}
            onAnimationEnd={e => { if (e.target === e.currentTarget) setBubbles(bs => bs.filter(x => x.id !== b.id)); }}>
            <Felt><BubbleArt /></Felt>
            {b.animal && <span className="in-bubble"><Felt>{ALL_ANIMALS[b.animal]}</Felt></span>}
          </button>
        ))}
        {bursts.map(x => <span key={x.id} className="burst" style={{ left: x.x, top: x.y }} />)}
      </div>
    </GamePage>
  );
}
