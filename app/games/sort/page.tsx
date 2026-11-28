'use client';
import { useEffect, useState } from 'react';
import { say, sample, shuffle, speakTime } from '@/lib/fx';
import { pop } from '@/lib/sound';
import { COLOURS, type ColourName } from '@/lib/palette';
import { Felt } from '@/components/felt';
import { Bucket, COLOURED } from '@/components/art';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';
import { useDrop } from '@/components/useDrop';

// Sorting by colour: drag each thing into the bucket of the same colour (or tap it, then tap the bucket).
type Item = (typeof COLOURED)[number];
const SORTABLE = [...new Set(COLOURED.map(c => c.colour))].filter(c => COLOURED.filter(x => x.colour === c).length >= 2) as ColourName[];
const INTRO = 'Put each thing in the bucket that is the same colour.';

export default function Sort() {
  const [buckets, setBuckets] = useState<ColourName[]>([]);
  const [left, setLeft] = useState<Item[]>([]);
  const [sorted, setSorted] = useState<Item[]>([]);
  const guide = useGuide();

  const deal = () => {
    const cs = sample(SORTABLE, 3);
    setBuckets(cs);
    setLeft(shuffle(cs.flatMap(c => sample(COLOURED.filter(x => x.colour === c), 2))));
    setSorted([]);
  };
  useEffect(() => { deal(); say(INTRO); }, []);

  const { piece, target, held } = useDrop((name, bucket) => {
    const item = left.find(i => i.name === name)!;
    if (item.colour !== bucket) {
      guide.react('hmm');
      say(`The ${item.name} is ${item.colour}. Find the ${item.colour} bucket.`);
      return false;
    }
    pop();
    const rest = left.filter(i => i !== item);
    setLeft(rest);
    setSorted([...sorted, item]);
    if (rest.length) { say(`${item.colour}!`); return true; }
    guide.react('yay');
    const line = 'All sorted! Well done!';
    say(line);
    setTimeout(deal, speakTime(line));
    return true;
  });

  return (
    <GamePage category="colours" guide={<Guide {...guide} onTap={() => say(INTRO)} />}>
      <div className="tray sort-items">
        {left.map(i => (
          <button key={i.name} className="piece" aria-label={i.name} {...piece(i.name)}><Felt>{i.art}</Felt></button>
        ))}
      </div>
      <div className="buckets">
        {buckets.map(c => (
          <button key={c} className={`bucket${held ? ' ready' : ''}`} aria-label={`${c} bucket`} {...target(c)}>
            <span className="in-bucket">{sorted.filter(i => i.colour === c).map(i => <Felt key={i.name}>{i.art}</Felt>)}</span>
            <Felt><Bucket color={COLOURS[c]} /></Felt>
          </button>
        ))}
      </div>
    </GamePage>
  );
}
