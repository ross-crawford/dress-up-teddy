'use client';
import { useEffect, useState } from 'react';
import { bounce, pick, pickOther, range, say, speakTime } from '@/lib/fx';
import { Felt, ICONS, THINGS, counted } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Counting to a target and knowing when to stop: teddy wants N things. Tap food onto the plate
// (tap again to take it back), then tap teddy to serve. Too few or too many and he says so.
export default function FeedTeddy() {
  const [want, setWant] = useState(0);
  const [thing, setThing] = useState('apple');
  const [plate, setPlate] = useState<number[]>([]);
  const [fed, setFed] = useState(false);
  const guide = useGuide();

  const ask = (n = want, t = thing) => say(`Teddy wants ${counted(n, t)}. Put them on the plate, then tap teddy.`);
  const next = (last = 0) => {
    const n = pickOther([1, 2, 3, 4, 5], last), t = pick(Object.keys(THINGS));
    setWant(n); setThing(t); setPlate([]); setFed(false);
    ask(n, t);
  };
  useEffect(() => next(), []); // eslint-disable-line react-hooks/exhaustive-deps

  function move(i: number, el: HTMLElement) {
    if (fed) return;
    bounce(el);
    const now = plate.includes(i) ? plate.filter(x => x !== i) : [...plate, i];
    setPlate(now);
    say(String(now.length));
  }

  function serve() {
    if (fed || !want) return;
    if (plate.length === want) {
      guide.react('yay');
      setFed(true);
      const line = `Yum yum! ${counted(want, thing)}. Thank you!`;
      say(line);
      setTimeout(() => next(want), speakTime(line));
    } else {
      guide.react('hmm');
      const more = want - plate.length;
      say(plate.length < want
        ? `That's ${plate.length}. Teddy wants ${want}. ${more === 1 ? 'One more!' : `${more} more!`}`
        : `Oh! That's ${plate.length}. Too many! Teddy wants ${want}. Take some back.`);
    }
  }

  return (
    <GamePage category="numbers" guide={<span className={plate.length && !fed ? 'nudge' : ''}><Guide {...guide} onTap={serve} /></span>}>
      <div className="want" aria-live="polite">
        <span className="numeral small">{want || ''}</span>
        <span className="want-thing"><Felt>{THINGS[thing]}</Felt></span>
      </div>
      <div className="tray food">
        {range(6).map(i => (
          <button key={`${thing}${want}-${i}`} className={`food-item${plate.includes(i) ? ' gone' : ''}`}
            aria-label={`${thing} ${i + 1}`} disabled={plate.includes(i)} onClick={e => move(i, e.currentTarget)}>
            <Felt>{THINGS[thing]}</Felt>
          </button>
        ))}
      </div>
      <div className="plate" aria-label={`plate with ${plate.length}`}>
        <Felt box="2 24 96 68">{ICONS.plate}</Felt>
        <div className="on-plate">
          {plate.map(i => (
            <button key={i} aria-label={`take back ${thing}`} onClick={e => move(i, e.currentTarget)}><Felt>{THINGS[thing]}</Felt></button>
          ))}
        </div>
      </div>
    </GamePage>
  );
}
