'use client';
import { useEffect, useState } from 'react';
import { bounce, say, shuffle, wobble } from '@/lib/fx';
import { chime, tone } from '@/lib/sound';
import { Felt, ICONS, starPath } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Number order: five numbered stars scattered in the sky. Tap them in order and the rocket climbs;
// rounds alternate counting up (1→5) and counting down (5→1, then blast off!).
type Star = { n: number; x: number; y: number };
const CELLS = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];

function layout(): Star[] {
  return shuffle(CELLS).slice(0, 5).map(([cx, cy], i) => ({
    n: i + 1,
    x: 17 + cx * 33 + (Math.random() - 0.5) * 10, // centre, % of the sky; jittered so it never looks gridded
    y: 16 + cy * 36 + (Math.random() - 0.5) * 10,
  }));
}

export default function Rocket() {
  const [stars, setStars] = useState<Star[]>([]);
  const [down, setDown] = useState(false);
  const [lit, setLit] = useState(0);
  const [launched, setLaunched] = useState(false);
  const guide = useGuide();
  const order = down ? [5, 4, 3, 2, 1] : [1, 2, 3, 4, 5];
  const want = order[lit];

  const start = (countdown: boolean) => {
    setStars(layout()); setDown(countdown); setLit(0); setLaunched(false);
    say(countdown ? 'Countdown! Find 5.' : 'Tap the numbers in order. Find 1.');
  };
  useEffect(() => start(false), []);

  function tap(s: Star, el: HTMLElement) {
    if (launched || order.indexOf(s.n) < lit) return;
    if (s.n !== want) {
      wobble(el);
      guide.react('hmm');
      say(`Find ${want}`);
      return;
    }
    bounce(el);
    tone(392 + (down ? 5 - s.n : s.n - 1) * 70, { dur: 0.35 });
    const now = lit + 1;
    setLit(now);
    if (now < 5) return say(String(s.n));
    setLaunched(true);
    guide.react('yay');
    chime();
    say(down ? '1! Blast off!' : '5! Blast off!');
    setTimeout(() => start(!down), 3200);
  }

  return (
    <GamePage category="numbers" guide={<Guide {...guide} onTap={() => say(launched ? 'Blast off!' : `Find ${want}`)} />}>
      <div className="sky">
        {stars.map(s => {
          const done = order.indexOf(s.n) < lit;
          return (
            <button key={`${down}${s.n}${s.x}`} className={`star-btn${done ? ' lit' : ''}`} aria-label={String(s.n)}
              style={{ left: `${s.x}%`, top: `${s.y}%` }} onClick={e => tap(s, e.currentTarget)}>
              <Felt><path d={starPath(50, 54, 46)} fill={done ? '#ffd36e' : '#fff6e6'} stroke="#4a2a1a" strokeWidth="4.5" strokeLinejoin="round" /></Felt>
              <span className="star-n">{s.n}</span>
            </button>
          );
        })}
        <div className={`rocket${launched ? ' launched' : ''}`} style={{ '--climb': lit / 5 } as React.CSSProperties}>
          <Felt>{ICONS.rocket}</Felt>
        </div>
      </div>
    </GamePage>
  );
}
