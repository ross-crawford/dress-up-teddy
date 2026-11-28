'use client';
import Pick from '@/components/Pick';
import { Blob } from '@/components/felt';

const COLOURS = { red: '#e53935', blue: '#1e88e5', yellow: '#fdd835', green: '#43a047', orange: '#fb8c00', purple: '#8e24aa', pink: '#f06292' };

const items = Object.entries(COLOURS).map(([name, c]) => ({ name, el: <Blob color={c} /> }));

export default function Colours() {
  return <Pick category="colours" items={items} prompt={n => `Find ${n}`} />;
}
