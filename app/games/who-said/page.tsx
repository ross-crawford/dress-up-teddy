'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt } from '@/components/felt';
import { ALL_ANIMALS } from '@/components/art';
import { SAYS } from '@/lib/animals';
import { pickOther, withAnswer } from '@/lib/fx';

// Listening: the reverse of Animal sounds. Hear the sound first, then find who makes it.
const NAMES = Object.keys(SAYS);

function next(prev: Round | null): Round {
  const who = pickOther(NAMES, prev?.choices.find(prev.right)?.id);
  const sound = SAYS[who];
  return {
    prompt: `${sound}! Who says ${sound.toLowerCase()}?`,
    choices: withAnswer(NAMES, who, 3).map(n => ({ id: n, name: n, el: <Felt>{ALL_ANIMALS[n]}</Felt> })),
    right: c => c.id === who,
    praise: () => `Yes! The ${who} says ${sound.toLowerCase()}!`,
  };
}

export default function WhoSaid() {
  return <Quiz category="animals" next={next} />;
}
