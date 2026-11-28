'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Blob } from '@/components/felt';
import { COLOURS, COLOUR_NAMES, type ColourName } from '@/lib/palette';
import { pickOther, withAnswer } from '@/lib/fx';

// Basic: "Find red" from three felt colour blobs.
function next(prev: Round | null): Round {
  const answer = pickOther(COLOUR_NAMES, prev?.choices.find(prev.right)?.name as ColourName | undefined);
  return {
    prompt: `Find ${answer}`,
    choices: withAnswer(COLOUR_NAMES, answer, 3).map(n => ({ id: n, name: n, el: <Blob color={COLOURS[n]} /> })),
    right: c => c.name === answer,
  };
}

export default function Colours() {
  return <Quiz category="colours" next={next} />;
}
