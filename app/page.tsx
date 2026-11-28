'use client';
import Link from 'next/link';
import { useState } from 'react';
import { APP_NAME, CATEGORIES, GAMES } from '@/lib/games';
import { Felt } from '@/components/felt';
import { buntingTile } from '@/public/games/teddy/art.js';

const bunting = `url("data:image/svg+xml,${encodeURIComponent(buntingTile())}")`;

// The hub is Robyn's felt quiet book: a sewn-on name tag, one coloured tab per topic,
// and the open tab's page holds its games as labelled felt cards.
export default function Hub() {
  const [tab, setTab] = useState(CATEGORIES[0].id);
  const page = CATEGORIES.find(c => c.id === tab)!.page;
  return (
    <div className="room">
      <div className="bunting" style={{ backgroundImage: bunting }} />
      <main className="book">
        <header className="book-head">
          <h1 className="name-tag">{APP_NAME}</h1>
          <nav className="tabs">
            {CATEGORIES.map(c => (
              <button key={c.id} aria-label={c.name} aria-pressed={tab === c.id} onClick={() => setTab(c.id)}
                style={{ '--page': c.page } as React.CSSProperties}>
                <Felt>{c.icon}</Felt>
              </button>
            ))}
          </nav>
        </header>
        <section className="page" style={{ '--page': page } as React.CSSProperties}>
          {GAMES.filter(g => g.category === tab).map(g => (
            // Client-side Link keeps the tap's user activation, which speech needs on the next page.
            <Link key={g.href} href={g.href} className="patch card">
              <span className="card-art">{g.art}</span>
              <span className="card-name">{g.name}</span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
