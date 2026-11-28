'use client';
import { useEffect, useState } from 'react';
import { an, bounce, say } from '@/lib/fx';
import { chime, pop } from '@/lib/sound';
import { COLOURS, COLOUR_NAMES } from '@/lib/palette';
import { Blob, Felt, INK } from '@/components/felt';
import { NewPage } from '@/components/art';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Colouring in: pick a felt colour, tap a part of the picture to fill it. Free play; teddy cheers a finished picture.
type Region = { id: string; d: string };
const petals = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3, x = 50 + Math.cos(a) * 15, y = 30 + Math.sin(a) * 15;
  return { id: `petal ${i + 1}`, d: `M${x - 10} ${y} a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0Z` };
});
const PICTURES: { name: string; regions: Region[]; lines?: React.ReactNode }[] = [
  {
    name: 'house',
    regions: [
      { id: 'grass', d: 'M0 84 Q50 76 100 84 V100 H0Z' },
      { id: 'sun', d: 'M74 16 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0Z' },
      { id: 'chimney', d: 'M62 22 H72 V40 L62 33Z' },
      { id: 'walls', d: 'M22 48 H78 V86 H22Z' },
      { id: 'roof', d: 'M12 50 L50 16 L88 50Z' },
      { id: 'door', d: 'M43 62 H57 V86 H43Z' },
      { id: 'left window', d: 'M28 56 H38 V66 H28Z' },
      { id: 'right window', d: 'M62 56 H72 V66 H62Z' },
    ],
  },
  {
    name: 'flower',
    regions: [
      { id: 'stem', d: 'M47 38 H53 V76 H47Z' },
      { id: 'left leaf', d: 'M48 64 Q28 50 22 62 Q34 74 48 68Z' },
      { id: 'right leaf', d: 'M52 56 Q72 42 78 54 Q66 66 52 60Z' },
      { id: 'pot', d: 'M30 74 H70 L64 97 H36Z' },
      ...petals,
      { id: 'middle', d: 'M41 30 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0Z' },
    ],
  },
  {
    name: 'butterfly',
    regions: [
      { id: 'top left wing', d: 'M48 46 Q20 4 10 28 Q6 52 48 50Z' },
      { id: 'top right wing', d: 'M52 46 Q80 4 90 28 Q94 52 52 50Z' },
      { id: 'bottom left wing', d: 'M48 52 Q14 58 20 82 Q34 94 48 58Z' },
      { id: 'bottom right wing', d: 'M52 52 Q86 58 80 82 Q66 94 52 58Z' },
      { id: 'left spot', d: 'M21 30 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0Z' },
      { id: 'right spot', d: 'M65 30 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0Z' },
      { id: 'body', d: 'M45 34 Q50 24 55 34 V74 Q50 84 45 74Z' },
    ],
    lines: <path d="M48 28 Q42 12 34 10 M52 28 Q58 12 66 10" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />,
  },
];
const BLANK = '#fff6e6';

export default function Paint() {
  const [pic, setPic] = useState(0);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [brush, setBrush] = useState<keyof typeof COLOURS>('red');
  const [cheered, setCheered] = useState(false);
  const guide = useGuide();
  const picture = PICTURES[pic];
  useEffect(() => say(`Let's paint ${an(picture.name)}! Pick a colour, then tap the picture.`), [pic]); // eslint-disable-line react-hooks/exhaustive-deps

  function fill(r: Region) {
    pop();
    const now = { ...fills, [r.id]: COLOURS[brush] };
    setFills(now);
    if (!cheered && picture.regions.every(x => now[x.id])) {
      setCheered(true);
      guide.react('yay');
      chime();
      say(`What a beautiful ${picture.name}!`);
    }
  }

  const newPicture = () => { setPic((pic + 1) % PICTURES.length); setFills({}); setCheered(false); };

  return (
    <GamePage category="colours" guide={<Guide {...guide} onTap={() => say(`Pick a colour, then tap the ${picture.name}.`)} />}>
      <svg viewBox="-2 -2 104 104" className="canvas" role="group" aria-label={`${picture.name} to colour in`}>
        <g filter="url(#felt)">
          {picture.regions.map(r => (
            <path key={`${pic}-${r.id}`} d={r.d} fill={fills[r.id] ?? BLANK} stroke={INK} strokeWidth="2.6" strokeLinejoin="round"
              role="button" tabIndex={0} aria-label={r.id} className="region"
              onClick={() => fill(r)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && fill(r)} />
          ))}
          {picture.lines}
        </g>
      </svg>
      <div className="palette">
        {COLOUR_NAMES.map(c => (
          <button key={c} className={`patch paint-pot${brush === c ? ' on' : ''}`} aria-label={c} aria-pressed={brush === c}
            onClick={e => { setBrush(c); bounce(e.currentTarget); say(c); }}>
            <Blob color={COLOURS[c]} />
          </button>
        ))}
        <button className="patch paint-pot" aria-label="New picture" onClick={newPicture}><Felt><NewPage /></Felt></button>
      </div>
    </GamePage>
  );
}
