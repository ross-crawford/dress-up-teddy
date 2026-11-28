'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CATEGORIES, GAMES } from '@/lib/games';

export default function Hub() {
  const [tab, setTab] = useState(CATEGORIES[0].id);
  return (
    <main className="hub">
      <nav className="tabs">
        {CATEGORIES.map(c => (
          <button key={c.id} aria-label={c.name} aria-pressed={tab === c.id} onClick={() => setTab(c.id)}>{c.icon}</button>
        ))}
      </nav>
      <div className="tiles">
        {GAMES.filter(g => g.category === tab).map(g => (
          // Client-side Link keeps the tap's user activation, which speech needs on the next page.
          <Link key={g.href} href={g.href} aria-label={g.name} className="tile">{g.icon}</Link>
        ))}
      </div>
    </main>
  );
}
