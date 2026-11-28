'use client';
import { useEffect, useRef, useState } from 'react';
import { pick, range, say, speakTime } from '@/lib/fx';
import { tone } from '@/lib/sound';
import { NOTE_COLOURS } from '@/components/art';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Listening and memory: teddy plays a little tune on the felt xylophone; she copies it.
// Tunes start at 2 notes and grow by one each time she gets it right (up to 5).
const NOTES = [523, 587, 659, 784, 880]; // C D E G A: a pentatonic scale, so any tune sounds nice
const NAMES = ['red', 'orange', 'yellow', 'green', 'blue'];
const STEP = 650;

export default function Music() {
  const [tune, setTune] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [busy, setBusy] = useState(true);
  const heard = useRef<number[]>([]), timers = useRef<number[]>([]);
  const guide = useGuide();

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const flash = (i: number) => { tone(NOTES[i], { dur: 0.45 }); setLit(i); later(() => setLit(null), 320); };

  function play(t: number[], intro: string) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setBusy(true);
    heard.current = [];
    say(intro);
    const lead = speakTime(intro) - 400;
    t.forEach((n, k) => later(() => flash(n), lead + k * STEP));
    later(() => { setBusy(false); say('Your turn!'); }, lead + t.length * STEP);
  }

  const newTune = (len: number) => {
    const t = range(len).map(() => pick(range(NOTES.length)));
    setTune(t);
    play(t, len === 2 ? 'Listen to teddy’s tune.' : `Listen! ${len} notes.`);
  };
  useEffect(() => { newTune(2); return () => timers.current.forEach(clearTimeout); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function tap(i: number) {
    flash(i);
    if (busy) return; // just a fun note while teddy plays
    const k = heard.current.length;
    if (i !== tune[k]) {
      guide.react('hmm');
      play(tune, 'Oops! Listen again.');
      return;
    }
    heard.current = [...heard.current, i];
    if (heard.current.length < tune.length) return;
    guide.react('yay');
    setBusy(true);
    const line = 'You did it! Lovely music!';
    later(() => say(line), 500);
    later(() => newTune(tune.length >= 5 ? 2 : tune.length + 1), 500 + speakTime(line));
  }

  return (
    <GamePage category="fun" guide={<Guide {...guide} onTap={() => tune.length && play(tune, 'Listen again.')} />}>
      <div className={`xylophone${busy ? ' listening' : ''}`}>
        {NOTE_COLOURS.map((c, i) => (
          <button key={c} className={`bar${lit === i ? ' lit' : ''}`} aria-label={`${NAMES[i]} note`}
            style={{ '--bar': c, '--h': `${100 - i * 11}%` } as React.CSSProperties}
            onPointerDown={() => tap(i)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && tap(i)} />
        ))}
      </div>
      <p className="breathe-word" aria-live="polite">{busy ? 'Listen…' : 'Your turn!'}</p>
    </GamePage>
  );
}
