'use client';
import { useEffect } from 'react';
import { say } from '@/lib/fx';
import { FEELINGS, FEELING_NAMES, FeelingFace, TONES } from '@/components/faces';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// The basic emotions game: meet six feelings. Tap a face to hear what that feeling is like;
// each face moves the way the feeling feels (a happy bounce, a sad droop, a cross shake…).
const MOVES: Record<string, Keyframe[]> = {
  happy: [{ transform: 'none' }, { transform: 'translateY(-14%) scale(1.08)' }, { transform: 'none' }, { transform: 'translateY(-8%)' }, { transform: 'none' }],
  sad: [{ transform: 'none' }, { transform: 'translateY(8%) rotate(-6deg) scale(.95)' }, { transform: 'translateY(8%) rotate(-6deg) scale(.95)' }, { transform: 'none' }],
  angry: [{ transform: 'none' }, { transform: 'translateX(-5%)' }, { transform: 'translateX(5%)' }, { transform: 'translateX(-5%)' }, { transform: 'translateX(5%)' }, { transform: 'none' }],
  scared: [{ transform: 'none' }, { transform: 'scale(.88)' }, { transform: 'scale(.9) translateX(-2%)' }, { transform: 'scale(.9) translateX(2%)' }, { transform: 'none' }],
  surprised: [{ transform: 'none' }, { transform: 'translateY(-18%) scale(1.12)' }, { transform: 'none' }],
  sleepy: [{ transform: 'none' }, { transform: 'rotate(14deg) translateY(4%)' }, { transform: 'rotate(14deg) translateY(4%)' }, { transform: 'none' }],
};
const INTRO = 'These are feelings. Tap a face!';

export default function Feelings() {
  const guide = useGuide();
  useEffect(() => say(INTRO), []);
  return (
    <GamePage category="emotions" guide={<Guide {...guide} onTap={() => say(INTRO)} />}>
      <div className="choices grid feelings">
        {FEELING_NAMES.map((f, i) => (
          <button key={f} className="patch" aria-label={f} onClick={e => {
            const face = e.currentTarget.querySelector('.art');
            if (face && !matchMedia('(prefers-reduced-motion: reduce)').matches) face.animate(MOVES[f], { duration: 1100, easing: 'ease-in-out' });
            guide.react(f === 'happy' || f === 'surprised' ? 'yay' : 'happy');
            say(FEELINGS[f].line);
          }}>
            <FeelingFace feel={f} tone={TONES[i % TONES.length]} />
          </button>
        ))}
      </div>
    </GamePage>
  );
}
