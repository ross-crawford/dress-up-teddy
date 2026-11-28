'use client';
import Pick from '@/components/Pick';

const SHAPES: Record<string, React.ReactNode> = {
  circle: <circle cx="50" cy="50" r="42" />,
  square: <rect x="10" y="10" width="80" height="80" rx="4" />,
  triangle: <polygon points="50,8 94,90 6,90" />,
  star: <polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38" />,
  heart: <path d="M50 88 C10 60 4 38 18 22 C30 10 46 16 50 30 C54 16 70 10 82 22 C96 38 90 60 50 88Z" />,
};

const shape = (name: string, fill: string, stroke: string) => (
  <svg viewBox="0 0 100 100" className="shape"><g fill={fill} stroke={stroke} strokeWidth="6" strokeLinejoin="round">{SHAPES[name]}</g></svg>
);

const items = Object.keys(SHAPES).map(name => ({ name, el: shape(name, '#ffb74d', '#4a2a1a') }));

export default function Shapes() {
  // The prompt shows the target's dashed outline; she taps the matching filled shape.
  return <Pick items={items} prompt={n => `Find the ${n}`} hint={t => <span className="outline">{shape(t.name, 'none', '#4a2a1a')}</span>} />;
}
