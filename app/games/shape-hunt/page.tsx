'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt, ShapeOutline } from '@/components/felt';
import { OBJECTS } from '@/components/art';
import { pickOther, sample, shuffle } from '@/lib/fx';

// Shapes in the real world: the page shows a stitched outline; find the two everyday things with that shape.
const SHAPED: Record<string, string[]> = {
  circle: ['ball', 'sun', 'clock'],
  square: ['present', 'window', 'block'],
  triangle: ['hat', 'pizza', 'tent'],
};
const NAME: Record<string, string> = { hat: 'party hat' };
const shapeOf = (thing: string) => Object.keys(SHAPED).find(k => SHAPED[k].includes(thing))!;

function next(prev: Round | null): Round {
  const want = pickOther(Object.keys(SHAPED), prev?.prompt.match(/Find two (\w+)s/)?.[1]);
  const others = Object.keys(SHAPED).filter(k => k !== want).flatMap(k => SHAPED[k]);
  const items = shuffle([...sample(SHAPED[want], 2), ...sample(others, 4)]);
  return {
    prompt: `Find two ${want}s!`,
    hint: <ShapeOutline name={want} />,
    choices: items.map(t => ({ id: t, name: NAME[t] ?? t, el: <Felt>{OBJECTS[t]}</Felt> })),
    right: c => shapeOf(c.id) === want,
    need: 2,
    grid: 3,
    praise: c => `Yes! The ${c.name} is a ${want}! Find one more.`,
    done: `Well done! You found two ${want}s!`,
  };
}

export default function ShapeHunt() {
  return <Quiz category="shapes" next={next} />;
}
