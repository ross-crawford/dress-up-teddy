'use client';
import Pick from '@/components/Pick';
import { SHAPES, Shape, ShapeOutline } from '@/components/felt';

const items = Object.keys(SHAPES).map(name => ({ name, el: <Shape name={name} /> }));

export default function Shapes() {
  // The page shows the target's stitched outline; she taps the felt shape that fits it.
  return <Pick category="shapes" items={items} prompt={n => `Find the ${n}`} hint={t => <ShapeOutline name={t.name} />} />;
}
