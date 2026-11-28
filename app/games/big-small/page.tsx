'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt, THINGS } from '@/components/felt';
import { pick, shuffle } from '@/lib/fx';

const SIZES = [{ id: 'small', scale: 0.42 }, { id: 'middle', scale: 0.7 }, { id: 'big', scale: 1 }];

// Comparing sizes: the same thing three times; find the biggest or the smallest (they take turns).
function next(prev: Round | null): Round {
  const want = prev?.prompt.includes('biggest') ? 'smallest' : 'biggest', thing = pick(Object.keys(THINGS));
  return {
    prompt: `Find the ${want} ${thing}`,
    choices: shuffle(SIZES).map(z => ({
      id: z.id, name: `${z.id} ${thing}`,
      el: <span className="sized" style={{ '--s': z.scale } as React.CSSProperties}><Felt>{THINGS[thing]}</Felt></span>,
    })),
    right: c => c.id === (want === 'biggest' ? 'big' : 'small'),
    praise: () => `Yes! That's the ${want}!`,
  };
}

export default function BigSmall() {
  return <Quiz category="numbers" next={next} />;
}
