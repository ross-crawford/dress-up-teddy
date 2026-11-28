'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt, THINGS } from '@/components/felt';
import { ALL_ANIMALS, HOMES } from '@/components/art';
import { LIVES } from '@/lib/animals';
import { pickOther, shuffle } from '@/lib/fx';

// Sorting by habitat: does it live in the pond, on the farm, or in the tree?
const ART: Record<string, React.ReactNode> = { ...ALL_ANIMALS, fish: THINGS.fish };
const HOME_ART: Record<string, React.ReactNode> = { pond: HOMES.pond, farm: HOMES.barn, tree: HOMES.tree };
const WHO = Object.keys(LIVES);

function next(prev: Round | null): Round {
  const who = pickOther(WHO, prev?.prompt.match(/does the (\w+) live/)?.[1]);
  const { home, where } = LIVES[who];
  return {
    prompt: `Where does the ${who} live?`,
    hint: <span className="hint-art"><Felt>{ART[who]}</Felt></span>,
    choices: shuffle(Object.keys(HOME_ART)).map(h => ({ id: h, name: h, el: <Felt>{HOME_ART[h]}</Felt> })),
    right: c => c.id === home,
    praise: () => `Yes! The ${who} lives ${where}!`,
  };
}

export default function Homes() {
  return <Quiz category="animals" next={next} />;
}
