'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { SHAPES, Shape, ShapeOutline } from '@/components/felt';
import { pickOther, withAnswer } from '@/lib/fx';

const NAMES = Object.keys(SHAPES);

// Basic: the page shows a stitched outline; she taps the felt shape that fits it.
function next(prev: Round | null): Round {
  const answer = pickOther(NAMES, prev?.choices.find(prev.right)?.name);
  return {
    prompt: `Find the ${answer}`,
    hint: <ShapeOutline name={answer} />,
    choices: withAnswer(NAMES, answer, 3).map(n => ({ id: n, name: n, el: <Shape name={n} /> })),
    right: c => c.name === answer,
  };
}

export default function Shapes() {
  return <Quiz category="shapes" next={next} />;
}
