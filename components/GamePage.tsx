import { pageColour } from '@/lib/games';

// One felt page in its topic's colour, sitting in the teal room, with teddy (the guide) peeking over the bottom edge.
export default function GamePage({ category, guide, children }: { category: string; guide: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="room">
      <main className="page game" style={{ '--page': pageColour(category) } as React.CSSProperties}>
        {children}
      </main>
      {guide}
    </div>
  );
}
