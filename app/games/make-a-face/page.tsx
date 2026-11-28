'use client';
import { useEffect, useState } from 'react';
import { an, bounce, pickOther, say, speakTime, withAnswer, wobble } from '@/lib/fx';
import { chime, pop } from '@/lib/sound';
import { Face, FEELINGS, TONES } from '@/components/faces';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Building an expression: "Make a sad face!" Pick the eyebrows, then the mouth.
// Two steps, each with three choices; the face in the middle grows as she builds it.
const TARGETS = ['happy', 'sad', 'angry', 'surprised'];
const BROW_OPTIONS = ['normal', 'worried', 'angry', 'raised'];
const MOUTH_OPTIONS = ['smile', 'frown', 'teeth', 'o'];
const BROW_NAME: Record<string, string> = { normal: 'gentle eyebrows', worried: 'worried eyebrows', angry: 'cross eyebrows', raised: 'raised eyebrows' };
const MOUTH_NAME: Record<string, string> = { smile: 'smiley mouth', frown: 'sad mouth', teeth: 'cross mouth', o: 'oh mouth' };

export default function MakeAFace() {
  const [want, setWant] = useState('');
  const [tone, setTone] = useState(TONES[1]);
  const [brows, setBrows] = useState<string | null>(null);
  const [mouth, setMouth] = useState<string | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const guide = useGuide();
  const step = !brows ? 'brows' : !mouth ? 'mouth' : 'done';
  const target = want ? FEELINGS[want] : null;

  const ask = (w = want, s = step) => say(s === 'brows' ? `Let's make ${an(w)} face! Pick the eyebrows.` : 'Now pick the mouth.');
  const start = (last?: string) => {
    const w = pickOther(TARGETS, last);
    setWant(w); setTone(pickOther(TONES, tone)); setBrows(null); setMouth(null);
    setOptions(withAnswer(BROW_OPTIONS, FEELINGS[w].brows, 3));
    ask(w, 'brows');
  };
  useEffect(() => start(), []); // eslint-disable-line react-hooks/exhaustive-deps

  function tap(opt: string, el: HTMLElement) {
    if (!target || step === 'done') return;
    const right = step === 'brows' ? target.brows : target.mouth;
    if (opt !== right) {
      wobble(el);
      guide.react('hmm');
      say(`Hmm, not that one. ${step === 'brows' ? 'Which eyebrows look' : 'Which mouth looks'} ${want}?`);
      return;
    }
    bounce(el);
    pop();
    if (step === 'brows') {
      setBrows(opt);
      setOptions(withAnswer(MOUTH_OPTIONS, target.mouth, 3));
      ask(want, 'mouth');
      return;
    }
    setMouth(opt);
    guide.react('yay');
    chime();
    const line = `That's ${an(want)} face!`;
    say(line);
    setTimeout(() => start(want), speakTime(line) + 800);
  }

  return (
    <GamePage category="emotions" guide={<Guide {...guide} onTap={() => want && ask()} />}>
      <div className="big-face" aria-label={step === 'done' ? `${want} face` : `face for ${want}, not finished`}>
        <Face tone={tone} brows={brows ?? 'none'} mouth={mouth ?? 'flat'} extra={step === 'done' ? target?.extra : undefined} />
      </div>
      <div className="choices">
        {options.map(opt => (
          <button key={`${step}-${opt}`} className="patch" aria-label={step === 'brows' ? BROW_NAME[opt] : MOUTH_NAME[opt]}
            onClick={e => tap(opt, e.currentTarget)}>
            {step === 'brows' ? <Face tone={tone} brows={opt} mouth="flat" /> : <Face tone={tone} brows={brows ?? 'none'} mouth={opt} />}
          </button>
        ))}
      </div>
    </GamePage>
  );
}
