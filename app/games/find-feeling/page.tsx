'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { FEELING_NAMES, FeelingFace, TONES } from '@/components/faces';
import { pickOther, sample, withAnswer } from '@/lib/fx';

// Reading faces: "Find the sad face" among three. Skin tones change every round, so it's the expression that counts.
function next(prev: Round | null): Round {
  const want = pickOther(FEELING_NAMES, prev?.choices.find(prev.right)?.id);
  const tones = sample(TONES, 3);
  return {
    prompt: `Find the ${want} face`,
    choices: withAnswer(FEELING_NAMES, want, 3).map((f, i) => ({ id: f, name: f, el: <FeelingFace feel={f} tone={tones[i]} /> })),
    right: c => c.id === want,
    praise: () => `Yes! That face is ${want}.`,
  };
}

export default function FindFeeling() {
  return <Quiz category="emotions" next={next} />;
}
