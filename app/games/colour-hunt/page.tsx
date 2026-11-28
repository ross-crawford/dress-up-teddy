'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt } from '@/components/felt';
import { COLOURED } from '@/components/art';
import { pickOther, sample, shuffle } from '@/lib/fx';

// Colour as a property of real things: "Find the yellow things" among six objects. Two are right; find both.
const HUNTABLE = [...new Set(COLOURED.map(c => c.colour))].filter(c => COLOURED.filter(x => x.colour === c).length >= 2);

function next(prev: Round | null): Round {
  const want = pickOther(HUNTABLE, prev?.prompt.match(/the (\w+) things/)?.[1]);
  const items = shuffle([...sample(COLOURED.filter(c => c.colour === want), 2), ...sample(COLOURED.filter(c => c.colour !== want), 4)]);
  return {
    prompt: `Find the ${want} things. There are two!`,
    choices: items.map(c => ({ id: c.name, name: c.name, el: <Felt>{c.art}</Felt> })),
    right: c => items.find(i => i.name === c.id)!.colour === want,
    need: 2,
    grid: true,
    praise: c => `Yes! The ${c.name} is ${want}! Find one more.`,
    done: `Well done! You found both ${want} things!`,
  };
}

export default function ColourHunt() {
  return <Quiz category="colours" next={next} />;
}
