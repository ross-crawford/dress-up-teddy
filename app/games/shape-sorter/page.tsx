'use client';
import { useEffect, useState } from 'react';
import { say, sample, shuffle, speakTime } from '@/lib/fx';
import { chime, pop } from '@/lib/sound';
import { SHAPES, Shape } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';
import { useDrop } from '@/components/useDrop';

// The classic shape-sorter toy: drag each felt shape into the hole it fits (or tap the shape, then the hole).
const FELTS: Record<string, string> = { circle: '#f48fb1', square: '#90caf9', triangle: '#a5d6a7', star: '#ffd36e', heart: '#ffab91' };
const INTRO = 'Put each shape in the hole it fits.';

export default function ShapeSorter() {
  const [holes, setHoles] = useState<string[]>([]);
  const [left, setLeft] = useState<string[]>([]);
  const guide = useGuide();

  const deal = () => {
    const shapes = sample(Object.keys(SHAPES), 3);
    setHoles(shuffle(shapes));
    setLeft(shuffle(shapes));
  };
  useEffect(() => { deal(); say(INTRO); }, []);

  const { piece, target, held } = useDrop((shape, hole) => {
    if (shape !== hole) {
      guide.react('hmm');
      say(`That doesn't fit. Find the ${shape} hole.`);
      return false;
    }
    pop();
    const rest = left.filter(x => x !== shape);
    setLeft(rest);
    if (rest.length) { say(`${shape}!`); return true; }
    guide.react('yay');
    chime();
    const line = 'All in! Well done!';
    say(line);
    setTimeout(deal, speakTime(line));
    return true;
  });

  return (
    <GamePage category="shapes" guide={<Guide {...guide} onTap={() => say(INTRO)} />}>
      <div className="tray sort-items">
        {left.map(n => <button key={n} className="piece big" aria-label={n} {...piece(n)}><Shape name={n} color={FELTS[n]} /></button>)}
      </div>
      <div className="sorter">
        {holes.map(n => (
          <button key={n} className={`hole${held ? ' ready' : ''}${left.includes(n) ? '' : ' filled'}`} aria-label={`${n} hole`} {...target(n)}>
            <svg viewBox="-4 -4 108 108" className="art" aria-hidden="true">
              <path d={SHAPES[n]} fill={left.includes(n) ? '#3a2418' : FELTS[n]} stroke="#4a2a1a" strokeWidth="5" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </GamePage>
  );
}
