'use client';
import { useEffect, useState } from 'react';
import { pick, say, sample, speakTime } from '@/lib/fx';
import { boing, chime } from '@/lib/sound';
import { ANIMALS, Felt } from '@/components/felt';
import { HIDES } from '@/components/art';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Object permanence and searching: puppy hides behind one of the hiding places. Look behind them to find him.
// Three places to start; after three finds there are four.
export default function HideSeek() {
  const [spots, setSpots] = useState<string[]>([]);
  const [puppy, setPuppy] = useState('');
  const [open, setOpen] = useState<string[]>([]);
  const [finds, setFinds] = useState(0);
  const guide = useGuide();
  const found = open.includes(puppy);

  const hide = (n: number) => {
    const s = sample(Object.keys(HIDES), n >= 3 ? 4 : 3);
    setSpots(s); setPuppy(pick(s)); setOpen([]);
    say('Puppy is hiding. Where is he?');
  };
  useEffect(() => hide(0), []);

  function look(spot: string) {
    if (found || open.includes(spot)) return;
    setOpen([...open, spot]);
    if (spot !== puppy) { boing(); say(`Not behind the ${spot}. Keep looking!`); return; }
    guide.react('yay');
    chime();
    const line = 'Peekaboo! You found puppy!';
    say(line);
    const n = finds + 1;
    setFinds(n);
    setTimeout(() => hide(n), speakTime(line) + 600);
  }

  return (
    <GamePage category="fun" guide={<Guide {...guide} onTap={() => say(found ? 'You found him!' : 'Where is puppy hiding?')} />}>
      <div className="hiding">
        {spots.map(s => (
          <button key={`${spots.join()}-${s}`} className={`spot${open.includes(s) ? ' open' : ''}`} aria-label={`look behind the ${s}`} onClick={() => look(s)}>
            {s === puppy && <span className="seeker"><Felt>{ANIMALS.dog}</Felt></span>}
            <span className="hider"><Felt>{HIDES[s]}</Felt></span>
          </button>
        ))}
      </div>
    </GamePage>
  );
}
