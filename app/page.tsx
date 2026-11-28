'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CATEGORIES, GAMES } from '@/lib/games';
import { Felt, ICONS } from '@/components/felt';
import { teddySVG, furTones, buntingTile } from '@/public/games/teddy/art.js';

const [furLight, furDark] = furTones('#e0a050');
const bunting = `url("data:image/svg+xml,${encodeURIComponent(buntingTile())}")`;

const TileArt = ({ icon }: { icon: string }) => icon === 'teddy'
  ? <span className="tile-teddy" style={{ '--fur': '#e0a050', '--fur-light': furLight, '--fur-dark': furDark } as React.CSSProperties}
      dangerouslySetInnerHTML={{ __html: teddySVG() }} />
  : <Felt>{ICONS[icon]}</Felt>;

// The hub is a felt quiet book: one coloured tab per topic, and the open tab's page holds its games.
export default function Hub() {
  const [tab, setTab] = useState(CATEGORIES[0].id);
  const page = CATEGORIES.find(c => c.id === tab)!.page;
  return (
    <div className="room">
      <div className="bunting" style={{ backgroundImage: bunting }} />
      <main className="book">
        <nav className="tabs">
          {CATEGORIES.map(c => (
            <button key={c.id} aria-label={c.name} aria-pressed={tab === c.id} onClick={() => setTab(c.id)}
              style={{ '--page': c.page } as React.CSSProperties}>
              <Felt>{ICONS[c.icon]}</Felt>
            </button>
          ))}
        </nav>
        <section className="page" style={{ '--page': page } as React.CSSProperties}>
          {GAMES.filter(g => g.category === tab).map(g => (
            // Client-side Link keeps the tap's user activation, which speech needs on the next page.
            <Link key={g.href} href={g.href} aria-label={g.name} className="patch tile"><TileArt icon={g.icon} /></Link>
          ))}
        </section>
      </main>
    </div>
  );
}
