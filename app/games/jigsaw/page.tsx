'use client';
import { useEffect, useState } from 'react';
import { an, say, shuffle, speakTime } from '@/lib/fx';
import { chime, pop } from '@/lib/sound';
import { ALL_ANIMALS } from '@/components/art';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';
import { useDrop } from '@/components/useDrop';

// A 4-piece jigsaw of an animal. The board shows a faint picture of each corner; drag the matching piece onto it
// (or tap the piece, then its spot).
const PICTURES = Object.keys(ALL_ANIMALS);
const Q = [[0, 0], [1, 0], [0, 1], [1, 1]];
const CORNER = ['top left', 'top right', 'bottom left', 'bottom right'];

const Quarter = ({ animal, q }: { animal: string; q: number }) => (
  <svg viewBox={`${Q[q][0] * 50 - 1} ${Q[q][1] * 50 - 1} 52 52`} className="art" aria-hidden="true">
    <g filter="url(#felt)">{ALL_ANIMALS[animal]}</g>
  </svg>
);

export default function Jigsaw() {
  const [animal, setAnimal] = useState('');
  const [left, setLeft] = useState<number[]>([]);
  const guide = useGuide();
  const placed = [0, 1, 2, 3].filter(q => !left.includes(q));

  const deal = (prev = '') => {
    const a = shuffle(PICTURES.filter(p => p !== prev))[0];
    setAnimal(a);
    setLeft(shuffle([0, 1, 2, 3]));
    say('Can you finish the puzzle?');
  };
  useEffect(() => deal(), []);

  const { piece, target, held } = useDrop((p, slot) => {
    if (String(p) !== slot) { guide.react('hmm'); say('Not there. Look at the picture.'); return false; }
    pop();
    const rest = left.filter(q => String(q) !== p);
    setLeft(rest);
    if (rest.length) return true;
    guide.react('yay');
    chime();
    const line = `You made ${an(animal)}!`;
    say(line);
    setTimeout(() => deal(animal), speakTime(line) + 800);
    return true;
  });

  return (
    <GamePage category="fun" guide={<Guide {...guide} onTap={() => say('Drag each piece to where it fits.')} />}>
      <div className="jigsaw">
        <div className="board" aria-label={`${animal} puzzle, ${placed.length} of 4 pieces`}>
          {Q.map((_, q) => (
            <button key={q} className={`slot-q${placed.includes(q) ? ' placed' : ''}${held ? ' ready' : ''}`} aria-label={`${CORNER[q]} spot`} {...target(String(q))}>
              {animal && <Quarter animal={animal} q={q} />}
            </button>
          ))}
        </div>
        <div className="tray pieces">
          {left.map(q => (
            <button key={`${animal}${q}`} className="piece quarter" aria-label={`${CORNER[q]} piece`} {...piece(String(q))}>
              <Quarter animal={animal} q={q} />
            </button>
          ))}
        </div>
      </div>
    </GamePage>
  );
}
