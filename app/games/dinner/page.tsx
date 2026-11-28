'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt, THINGS } from '@/components/felt';
import { ALL_ANIMALS, FOODS } from '@/components/art';
import { EATS } from '@/lib/animals';
import { pickOther, withAnswer } from '@/lib/fx';

// Making connections: what does each animal like to eat?
const FOOD_ART: Record<string, React.ReactNode> = { ...FOODS, fish: THINGS.fish, apple: THINGS.apple };
const WHO = Object.keys(EATS), FOOD_NAMES = Object.keys(FOOD_ART);

function next(prev: Round | null): Round {
  const who = pickOther(WHO, prev?.prompt.match(/the (\w+) eat/)?.[1]);
  const { food, line } = EATS[who];
  return {
    prompt: `What does the ${who} eat?`,
    hint: <span className="hint-art"><Felt>{ALL_ANIMALS[who]}</Felt></span>,
    choices: withAnswer(FOOD_NAMES, food, 3).map(f => ({ id: f, name: f, el: <Felt>{FOOD_ART[f]}</Felt> })),
    right: c => c.id === food,
    praise: () => line,
  };
}

export default function Dinner() {
  return <Quiz category="animals" next={next} />;
}
