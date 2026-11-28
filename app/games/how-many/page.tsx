'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt, PLURAL, THINGS, counted } from '@/components/felt';
import { pick, pickOther, range, withAnswer } from '@/lib/fx';

const NUMS = [1, 2, 3, 4, 5];

// Step up from Counting: count a group in your head, then find the written number.
function next(prev: Round | null): Round {
  const n = pickOther(NUMS, Number(prev?.choices.find(prev.right)?.id)), thing = pick(Object.keys(THINGS));
  return {
    prompt: `How many ${PLURAL[thing]}?`,
    hint: <div className="tray">{range(n).map(i => <Felt key={i}>{THINGS[thing]}</Felt>)}</div>,
    choices: withAnswer(NUMS, n, 3).map(k => ({ id: String(k), name: String(k), el: <span className="numeral">{k}</span> })),
    right: c => c.id === String(n),
    praise: () => `Yes! ${counted(n, thing)}!`,
  };
}

export default function HowMany() {
  return <Quiz category="numbers" next={next} />;
}
