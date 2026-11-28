'use client';
import Quiz, { type Round } from '@/components/Quiz';
import { Felt } from '@/components/felt';
import { SCENES } from '@/components/art';
import { FEELING_NAMES, FeelingFace, TONES } from '@/components/faces';
import { pickOther, sample, withAnswer } from '@/lib/fx';

// Feelings have causes: a little story, then "how does teddy feel?" — and what helps.
const STORIES: { scene: string; feel: string; story: string; help: string }[] = [
  { scene: 'icecream', feel: 'sad', story: 'Oh no! Teddy dropped his ice cream.', help: 'Yes, teddy feels sad. A big cuddle will help.' },
  { scene: 'present', feel: 'happy', story: 'Teddy got a present!', help: 'Yes, teddy feels happy! Hooray!' },
  { scene: 'storm', feel: 'scared', story: 'Crash! A big, loud thunderstorm!', help: 'Yes, teddy feels scared. Let’s hold his paw.' },
  { scene: 'tower', feel: 'angry', story: 'Someone knocked down teddy’s tower!', help: 'Yes, teddy feels angry. Let’s take a big, slow breath.' },
  { scene: 'pop', feel: 'surprised', story: 'Pop! The balloon went bang!', help: 'Yes, teddy feels surprised! Oh!' },
  { scene: 'moon', feel: 'sleepy', story: 'It’s bedtime, and the moon is out.', help: 'Yes, teddy feels sleepy. Night night, teddy.' },
];

function next(prev: Round | null): Round {
  const s = pickOther(STORIES, STORIES.find(x => x.story && prev?.prompt.startsWith(x.story)));
  const tones = sample(TONES, 3);
  return {
    prompt: `${s.story} How does teddy feel?`,
    hint: <span className="hint-art scene"><Felt>{SCENES[s.scene]}</Felt></span>,
    choices: withAnswer(FEELING_NAMES, s.feel, 3).map((f, i) => ({ id: f, name: f, el: <FeelingFace feel={f} tone={tones[i]} /> })),
    right: c => c.id === s.feel,
    praise: () => s.help,
  };
}

export default function TeddyFeels() {
  return <Quiz category="emotions" next={next} />;
}
