'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt } from '@/components/felt';
import { ALL_ANIMALS } from '@/components/art';
import { pickOther, withAnswer } from '@/lib/fx';

// Visual matching: only the outline is shown, so ears, horns and wool are the clues.
const NAMES = Object.keys(ALL_ANIMALS);

function next(prev: Round | null): Round {
  const who = pickOther(NAMES, prev?.choices.find(prev.right)?.id);
  return {
    prompt: 'Whose shadow is this?',
    hint: <span className="hint-art shadow"><Felt>{ALL_ANIMALS[who]}</Felt></span>,
    choices: withAnswer(NAMES, who, 3).map(n => ({ id: n, name: n, el: <Felt>{ALL_ANIMALS[n]}</Felt> })),
    right: c => c.id === who,
    praise: () => `Yes! It's the ${who}!`,
  };
}

export default function Shadows() {
  return <Quiz category="animals" next={next} />;
}
