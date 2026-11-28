'use client';
import { bounce, say } from '@/lib/fx';

const ANIMALS = [
  { icon: '🐮', name: 'cow', sound: 'Moo' }, { icon: '🐷', name: 'pig', sound: 'Oink oink' },
  { icon: '🐶', name: 'dog', sound: 'Woof woof' }, { icon: '🐱', name: 'cat', sound: 'Meow' },
  { icon: '🦆', name: 'duck', sound: 'Quack quack' }, { icon: '🐑', name: 'sheep', sound: 'Baa' },
];

// Free play: tap an animal to hear "Moo! The cow says moo."
export default function Animals() {
  return (
    <main className="game">
      <div className="choices grid">
        {ANIMALS.map(a => (
          <button key={a.name} aria-label={a.name} onClick={e => { bounce(e.currentTarget); say(`${a.sound}! The ${a.name} says ${a.sound.toLowerCase()}.`); }}>
            {a.icon}
          </button>
        ))}
      </div>
    </main>
  );
}
