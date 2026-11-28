'use client';
import { bounce, say } from '@/lib/fx';
import { ANIMALS, Felt } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

const SOUNDS: Record<string, string> = { cow: 'Moo', pig: 'Oink oink', dog: 'Woof woof', cat: 'Meow', duck: 'Quack quack', sheep: 'Baa' };

// Free play: tap an animal to hear "Moo! The cow says moo." Teddy giggles along.
export default function Animals() {
  const guide = useGuide();
  return (
    <GamePage category="animals" guide={<Guide {...guide} onTap={() => { guide.react('yay'); say('Tap an animal!'); }} />}>
      <div className="choices grid">
        {Object.entries(SOUNDS).map(([name, sound]) => (
          <button key={name} className="patch" aria-label={name} onClick={e => {
            bounce(e.currentTarget);
            guide.react('yay');
            say(`${sound}! The ${name} says ${sound.toLowerCase()}.`);
          }}>
            <Felt>{ANIMALS[name]}</Felt>
          </button>
        ))}
      </div>
    </GamePage>
  );
}
