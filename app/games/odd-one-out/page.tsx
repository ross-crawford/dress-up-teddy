'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { SHAPES, Shape } from '@/components/felt';
import { sample, shuffle } from '@/lib/fx';

// Same and different: three shapes match, one doesn't. Colours are mixed up on purpose,
// so it's the shape (not the colour) that has to be noticed.
const FELTS = ['#ffd36e', '#f48fb1', '#90caf9', '#a5d6a7', '#ffab91', '#ce93d8'];

function next(): Round {
  const [same, odd] = sample(Object.keys(SHAPES), 2);
  const shapes = shuffle([odd, same, same, same]), felts = sample(FELTS, 4);
  return {
    prompt: 'Which one is different?',
    choices: shapes.map((n, i) => ({ id: `${i}`, name: n, el: <Shape name={n} color={felts[i]} /> })),
    right: c => c.name === odd,
    grid: 2,
    praise: () => `Yes! That one is a ${odd}. The others are ${same}s!`,
  };
}
export default function OddOneOut() {
  return <Quiz category="shapes" next={next} />;
}
