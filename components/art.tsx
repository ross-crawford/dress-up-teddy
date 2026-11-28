// More felt artwork (objects, animals, food, homes, scenes) in the same style as felt.tsx:
// 100×100 boxes, ink outlines, flat felt fills, dashed stitching, drawn inside <Felt>.
import type { ReactNode } from 'react';
import { ANIMALS, INK, THINGS, starPath } from './felt';

const o = (w = 4.5) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });
const s = (c: string, w = 1.8) => ({ fill: 'none', stroke: c, strokeWidth: w, strokeDasharray: '4 3.5', strokeLinecap: 'round' as const });
const eyes = (y: number, l = 40, r = 60, rad = 4) => [l, r].map(x => (
  <g key={x}><circle cx={x} cy={y} r={rad} fill={INK} /><circle cx={x + 1.4} cy={y - 1.5} r={rad * 0.35} fill="#fff" /></g>
));
// A bumpy cloud shape (bush, tree top, sheep's wool): an ink outline layer, then the fill on top, so the bumps merge.
const cloud = (bumps: [number, number, number][], fill: string) => <>
  {bumps.map(([x, y, r]) => <circle key={`o${x}${y}`} cx={x} cy={y} r={r} fill={fill} stroke={INK} strokeWidth="9" />)}
  {bumps.map(([x, y, r]) => <circle key={`f${x}${y}`} cx={x} cy={y} r={r} fill={fill} />)}
</>;

// ---- everyday objects (also sorted by colour and by shape) ----
export const OBJECTS: Record<string, ReactNode> = {
  ball: <>
    <circle cx="50" cy="52" r="38" fill="#e53935" {...o()} />
    <path d="M14 44 Q50 62 86 44 M50 14 Q34 52 50 90" fill="none" stroke="#fff6e6" strokeWidth="5" />
    <circle cx="50" cy="52" r="38" fill="none" {...o()} />
  </>,
  sun: <>
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4, x = 50 + Math.cos(a) * 40, y = 52 + Math.sin(a) * 40;
      return <path key={i} d={`M${50 + Math.cos(a) * 30} ${52 + Math.sin(a) * 30} L${x} ${y}`} {...o(6)} />;
    })}
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4, x = 50 + Math.cos(a) * 40, y = 52 + Math.sin(a) * 40;
      return <path key={`c${i}`} d={`M${50 + Math.cos(a) * 30} ${52 + Math.sin(a) * 30} L${x} ${y}`} stroke="#fdd835" strokeWidth="2.5" strokeLinecap="round" />;
    })}
    <circle cx="50" cy="52" r="26" fill="#fdd835" {...o()} />
    {eyes(48, 42, 58, 3)}
    <path d="M42 58 Q50 65 58 58" fill="none" {...o(3)} />
  </>,
  clock: <>
    <circle cx="50" cy="52" r="38" fill="#fff6e6" {...o()} />
    <circle cx="50" cy="52" r="30" {...s('#c9844a', 2)} />
    {[0, 1, 2, 3].map(i => <circle key={i} cx={50 + Math.cos((i * Math.PI) / 2) * 26} cy={52 + Math.sin((i * Math.PI) / 2) * 26} r="3" fill={INK} />)}
    <path d="M50 52 V32 M50 52 L64 60" fill="none" {...o(5)} />
  </>,
  present: <>
    <rect x="14" y="34" width="72" height="56" rx="4" fill="#1e88e5" {...o()} />
    <rect x="10" y="26" width="80" height="16" rx="4" fill="#5aa0e6" {...o()} />
    <path d="M44 26 H56 V90 H44Z" fill="#fdd835" {...o(3.5)} />
    <path d="M50 26 Q34 6 26 14 Q22 24 50 26 Q66 6 74 14 Q78 24 50 26Z" fill="#fdd835" {...o(3.5)} />
  </>,
  window: <>
    <rect x="12" y="12" width="76" height="76" rx="6" fill="#c9844a" {...o()} />
    <rect x="22" y="22" width="56" height="56" rx="3" fill="#bfe6ff" {...o(3)} />
    <path d="M50 22 V78 M22 50 H78" {...o(6)} />
    <path d="M50 22 V78 M22 50 H78" stroke="#c9844a" strokeWidth="2.5" />
  </>,
  block: <>
    <rect x="14" y="14" width="72" height="72" rx="6" fill="#43a047" {...o()} />
    <rect x="22" y="22" width="56" height="56" rx="3" {...s('#fff6e6', 2.2)} />
    <text x="50" y="69" textAnchor="middle" fontSize="48" fontWeight="800" fill="#fff6e6" stroke={INK} strokeWidth="4" paintOrder="stroke"
      style={{ fontFamily: 'var(--font-baloo)' }}>A</text>
  </>,
  hat: <>
    <path d="M50 12 L80 88 H20Z" fill="#f06292" {...o()} />
    <path d="M38 42 L62 42 M30 64 L70 64" stroke="#fdd835" strokeWidth="6" />
    <path d="M50 12 L80 88 H20Z" fill="none" {...o()} />
    <circle cx="50" cy="12" r="8" fill="#fdd835" {...o(3.5)} />
  </>,
  pizza: <>
    <path d="M12 20 Q50 8 88 20 L50 92Z" fill="#fdd835" {...o()} />
    <path d="M12 20 Q50 8 88 20 L84 30 Q50 18 16 30Z" fill="#e0a050" {...o(3.5)} />
    {[[40, 40], [60, 44], [50, 62]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#e53935" {...o(3)} />)}
  </>,
  tent: <>
    <path d="M50 12 L92 86 H8Z" fill="#43a047" {...o()} />
    <path d="M50 44 L66 86 H34Z" fill="#2e6b32" {...o(3.5)} />
    <path d="M50 12 V4" {...o(4)} /><path d="M50 4 L62 8 L50 12" fill="#e53935" {...o(3)} />
  </>,
  leaf: <>
    <path d="M18 82 Q14 24 82 16 Q88 76 18 82Z" fill="#43a047" {...o()} />
    <path d="M18 82 Q46 54 70 28" fill="none" {...o(3)} />
    <path d="M36 62 L30 46 M50 48 L46 32 M44 58 L60 56" {...s('#a5d6a7', 2)} />
  </>,
  grapes: <>
    <path d="M50 18 Q52 6 62 8" fill="none" {...o(4)} />
    <path d="M54 14 Q70 4 80 14 Q66 24 54 14Z" fill="#43a047" {...o(3)} />
    {cloud([[38, 30, 11], [62, 30, 11], [50, 32, 11], [32, 50, 11], [50, 50, 11], [68, 50, 11], [40, 68, 11], [60, 68, 11], [50, 84, 11]], '#8e24aa')}
    {[[38, 30], [62, 30], [50, 50], [40, 68], [60, 68], [32, 50], [68, 50], [50, 84]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 4} ${y - 3} Q${x - 2} ${y - 6} ${x + 1} ${y - 6}`} fill="none" stroke="#ce93d8" strokeWidth="2.5" strokeLinecap="round" />)}
  </>,
  flower: <>
    <path d="M50 56 V94" {...o(7)} /><path d="M50 56 V94" stroke="#43a047" strokeWidth="3" />
    {[0, 1, 2, 3, 4].map(i => {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      return <circle key={i} cx={50 + Math.cos(a) * 20} cy={38 + Math.sin(a) * 20} r="14" fill="#f06292" {...o()} />;
    })}
    <circle cx="50" cy="38" r="11" fill="#fdd835" {...o()} />
  </>,
  carrot: <>
    <path d="M42 26 Q34 6 44 10 Q50 0 56 10 Q66 6 58 26Z" fill="#43a047" {...o(3.5)} />
    <path d="M50 94 L32 30 Q50 20 68 30Z" fill="#fb8c00" {...o()} />
    <path d="M40 44 H48 M46 60 H56 M44 74 H50" fill="none" {...o(3)} />
  </>,
};


export const Bucket = ({ color }: { color: string }) => <>
  <path d="M18 34 Q50 4 82 34" fill="none" {...o(4)} />
  <path d="M14 34 H86 L76 92 H24Z" fill={color} {...o()} />
  <ellipse cx="50" cy="34" rx="36" ry="9" fill="#00000030" {...o()} />
  <path d="M20 50 H80" {...s('#ffffff99', 2.2)} />
</>;

// ---- more animals ----
export const MORE_ANIMALS: Record<string, ReactNode> = {
  rabbit: <>
    <ellipse cx="38" cy="24" rx="9" ry="22" fill="#cfc6bd" {...o()} /><ellipse cx="62" cy="24" rx="9" ry="22" fill="#cfc6bd" {...o()} />
    <ellipse cx="38" cy="25" rx="4" ry="14" fill="#f8b4c0" /><ellipse cx="62" cy="25" rx="4" ry="14" fill="#f8b4c0" />
    <circle cx="50" cy="62" r="28" fill="#cfc6bd" {...o()} />
    {eyes(56)}
    <path d="M46 66 L54 66 L50 71Z" fill="#f48fb1" {...o(2.5)} />
    <path d="M50 71 V76 M44 78 Q50 81 56 78 M30 68 H16 M30 73 L17 77 M70 68 H84 M70 73 L83 77" fill="none" {...o(2.5)} />
  </>,
  mouse: <>
    <circle cx="24" cy="34" r="17" fill="#b8b0aa" {...o()} /><circle cx="76" cy="34" r="17" fill="#b8b0aa" {...o()} />
    <circle cx="24" cy="34" r="9" fill="#f8b4c0" /><circle cx="76" cy="34" r="9" fill="#f8b4c0" />
    <ellipse cx="50" cy="60" rx="27" ry="25" fill="#b8b0aa" {...o()} />
    {eyes(54)}
    <circle cx="50" cy="70" r="5" fill="#f48fb1" {...o(2.5)} />
    <path d="M36 70 H18 M36 75 L20 80 M64 70 H82 M64 75 L80 80" fill="none" {...o(2.5)} />
  </>,
  frog: <>
    <circle cx="32" cy="36" r="14" fill="#6cc070" {...o()} /><circle cx="68" cy="36" r="14" fill="#6cc070" {...o()} />
    <ellipse cx="50" cy="62" rx="38" ry="26" fill="#6cc070" {...o()} />
    <circle cx="32" cy="36" r="14" fill="#6cc070" /><circle cx="68" cy="36" r="14" fill="#6cc070" />
    {[32, 68].map(x => <g key={x}><circle cx={x} cy="36" r="8" fill="#fff" {...o(3)} /><circle cx={x + 1} cy="37" r="4" fill={INK} /></g>)}
    <path d="M28 66 Q50 82 72 66" fill="none" {...o(4)} />
    <ellipse cx="24" cy="60" rx="5" ry="3.5" fill="#e8505b" opacity=".4" /><ellipse cx="76" cy="60" rx="5" ry="3.5" fill="#e8505b" opacity=".4" />
  </>,
  bird: <>
    <path d="M44 24 Q46 10 52 18 Q56 8 58 22" fill="#1e88e5" {...o(3.5)} />
    <ellipse cx="20" cy="58" rx="10" ry="16" transform="rotate(20 20 58)" fill="#1565c0" {...o()} />
    <ellipse cx="80" cy="58" rx="10" ry="16" transform="rotate(-20 80 58)" fill="#1565c0" {...o()} />
    <circle cx="50" cy="54" r="31" fill="#1e88e5" {...o()} />
    <ellipse cx="50" cy="68" rx="17" ry="14" fill="#d4efff" />
    {eyes(46)}
    <path d="M44 54 L56 54 L50 63Z" fill="#fdd835" {...o(3)} />
  </>,
  owl: <>
    <path d="M22 34 L24 10 L42 26Z M78 34 L76 10 L58 26Z" fill="#a8714a" {...o()} />
    <ellipse cx="50" cy="56" rx="34" ry="36" fill="#a8714a" {...o()} />
    <ellipse cx="50" cy="72" rx="20" ry="16" fill="#e8c9a0" />
    <path d="M42 68 l4 4 l4 -4 l4 4 l4 -4 M44 78 l3 3 l3 -3 l3 3 l3 -3" fill="none" stroke="#a8714a" strokeWidth="2.2" strokeLinecap="round" />
    {[36, 64].map(x => <g key={x}><circle cx={x} cy="44" r="13" fill="#fff6e6" {...o(3.5)} /><circle cx={x} cy="45" r="6" fill={INK} /><circle cx={x + 2} cy="43" r="2" fill="#fff" /></g>)}
    <path d="M45 54 L55 54 L50 63Z" fill="#fb8c00" {...o(3)} />
  </>,
};

// ---- food ----
export const FOODS: Record<string, ReactNode> = {
  grass: <>
    {[[14, 34, 30], [28, 18, 44], [44, 22, 58], [58, 14, 70], [72, 30, 86]].map(([x0, tip, x1]) => (
      <path key={x0} d={`M${x0} 90 Q${(x0 + x1) / 2 - 4} ${tip} ${(x0 + x1) / 2 + 2} ${tip - 6} Q${(x0 + x1) / 2 + 4} ${tip + 20} ${x1} 90Z`} fill="#6cc070" {...o(3.5)} />
    ))}
    <path d="M8 90 H92" {...o(4.5)} />
  </>,
  bone: <>
    {[[22, 38], [22, 62], [78, 38], [78, 62]].map(([x, y]) => <circle key={`o${x}${y}`} cx={x} cy={y} r="12" fill="#f5ead3" stroke={INK} strokeWidth="9" />)}
    <rect x="22" y="40" width="56" height="20" fill="#f5ead3" stroke={INK} strokeWidth="9" />
    {[[22, 38], [22, 62], [78, 38], [78, 62]].map(([x, y]) => <circle key={`f${x}${y}`} cx={x} cy={y} r="12" fill="#f5ead3" />)}
    <rect x="22" y="40" width="56" height="20" fill="#f5ead3" />
    <path d="M30 50 H70" {...s('#c9a77a', 2)} />
  </>,
  carrot: OBJECTS.carrot,
  cheese: <>
    <path d="M10 58 L66 26 L92 44 L92 76 L10 82Z" fill="#fdd835" {...o()} />
    <path d="M10 58 L92 44" fill="none" {...o(3.5)} />
    <circle cx="34" cy="68" r="6" fill="#e0b62e" {...o(2.5)} /><circle cx="64" cy="62" r="8" fill="#e0b62e" {...o(2.5)} />
    <circle cx="80" cy="72" r="4" fill="#e0b62e" {...o(2.5)} /><circle cx="60" cy="40" r="4" fill="#e0b62e" />
  </>,
};

// ---- homes ----
export const HOMES: Record<string, ReactNode> = {
  pond: <>
    <path d="M78 66 V22" {...o(4)} /><ellipse cx="78" cy="28" rx="5" ry="11" fill="#8a5a3a" {...o(3)} />
    <path d="M86 68 V34" {...o(4)} /><ellipse cx="86" cy="40" rx="4.5" ry="9" fill="#8a5a3a" {...o(3)} />
    <ellipse cx="50" cy="70" rx="44" ry="22" fill="#5aa0e6" {...o()} />
    <path d="M24 70 Q34 64 44 70 M54 78 Q62 72 72 78" {...s('#d4efff', 2.4)} />
    <path d="M30 76 A10 6 0 1 1 40 78 L34 74Z" fill="#6cc070" {...o(3)} />
  </>,
  barn: <>
    <path d="M18 46 L50 24 L82 46 V90 H18Z" fill="#e53935" {...o()} />
    <path d="M10 50 L50 18 L90 50" fill="none" {...o(9)} />
    <path d="M10 50 L50 18 L90 50" fill="none" stroke="#fff6e6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="36" y="58" width="28" height="32" fill="#fff6e6" {...o(3.5)} />
    <path d="M36 58 L64 90 M64 58 L36 90" {...o(3)} />
    <circle cx="50" cy="42" r="6" fill="#fff6e6" {...o(3)} />
  </>,
  tree: <>
    <path d="M44 92 L46 58 H54 L56 92Z" fill="#a8693a" {...o()} />
    {cloud([[32, 44, 18], [50, 30, 22], [68, 44, 18], [50, 52, 18]], '#43a047')}
    <circle cx="36" cy="40" r="4" fill="#e53935" {...o(2)} /><circle cx="62" cy="34" r="4" fill="#e53935" {...o(2)} /><circle cx="56" cy="54" r="4" fill="#e53935" {...o(2)} />
  </>,
};

// ---- hiding places (Where's teddy?) ----
export const HIDES: Record<string, ReactNode> = {
  bush: cloud([[22, 66, 18], [40, 50, 22], [62, 48, 22], [80, 64, 18], [50, 72, 20]], '#6cc070'),
  box: <>
    <path d="M12 40 H88 V92 H12Z" fill="#d9a066" {...o()} />
    <path d="M12 40 L4 24 H40 L50 40Z M88 40 L96 24 H60 L50 40Z" fill="#c48a52" {...o()} />
    <path d="M30 60 H70" {...s('#8a5a3a', 2.2)} />
  </>,
  tree: HOMES.tree,
  barn: HOMES.barn,
};

// ---- little scenes (How does teddy feel?) ----
export const SCENES: Record<string, ReactNode> = {
  icecream: <>
    <path d="M14 84 Q20 70 34 76 Q40 64 54 72 Q66 64 74 76 Q88 74 86 86 Z" fill="#f48fb1" {...o()} />
    <path d="M36 80 L64 80 L50 30Z" fill="#e0a050" {...o()} />
    <path d="M42 66 L56 54 M44 74 L60 62 M46 50 L52 46" fill="none" stroke="#a8693a" strokeWidth="2.5" />
    <path d="M16 92 H86" {...o(4)} />
  </>,
  present: OBJECTS.present,
  storm: <>
    {cloud([[28, 36, 16], [48, 26, 20], [70, 36, 16], [50, 42, 18]], '#9aa3ad')}
    <path d="M52 48 L40 70 H52 L44 94 L68 62 H56 L64 48Z" fill="#fdd835" {...o(3.5)} />
    <path d="M22 60 L18 72 M30 66 L26 78 M76 58 L72 70 M84 64 L80 76" stroke="#5aa0e6" strokeWidth="4" strokeLinecap="round" />
  </>,
  tower: <>
    <path d="M6 92 H94" {...o(4)} />
    <rect x="10" y="66" width="24" height="24" rx="3" fill="#e53935" transform="rotate(-12 22 78)" {...o()} />
    <rect x="40" y="68" width="24" height="24" rx="3" fill="#fdd835" transform="rotate(18 52 80)" {...o()} />
    <rect x="66" y="42" width="24" height="24" rx="3" fill="#1e88e5" transform="rotate(30 78 54)" {...o()} />
    <rect x="34" y="30" width="22" height="22" rx="3" fill="#43a047" transform="rotate(-30 45 41)" {...o()} />
    <path d="M60 22 L66 16 M70 28 L78 24 M24 38 L18 32" {...o(3)} />
  </>,
  pop: <>
    <path d={starPath(50, 50, 44, 26, 9)} fill="#fdd835" {...o()} />
    <text x="50" y="60" textAnchor="middle" fontSize="28" fontWeight="800" fill="#e53935" stroke={INK} strokeWidth="3.5" paintOrder="stroke"
      style={{ fontFamily: 'var(--font-baloo)' }}>POP!</text>
    <path d="M14 18 L24 26 M84 14 L76 24 M88 84 L78 76" fill="none" stroke="#e53935" strokeWidth="5" strokeLinecap="round" />
  </>,
  moon: <>
    <path d="M60 12 A38 38 0 1 0 88 66 A30 30 0 1 1 60 12Z" fill="#fff3b0" {...o()} />
    {[[22, 24], [80, 22], [30, 84]].map(([x, y]) => <path key={x} d={starPath(x, y, 8)} fill="#fdd835" {...o(2.5)} />)}
  </>,
};

/** Things a colour game can ask about, each with its one clear colour (names from lib/palette). */
export const COLOURED: { name: string; colour: string; art: ReactNode }[] = [
  { name: 'apple', colour: 'red', art: THINGS.apple }, { name: 'ball', colour: 'red', art: OBJECTS.ball },
  { name: 'duck', colour: 'yellow', art: THINGS.duck }, { name: 'banana', colour: 'yellow', art: THINGS.banana },
  { name: 'star', colour: 'yellow', art: THINGS.star }, { name: 'sun', colour: 'yellow', art: OBJECTS.sun },
  { name: 'car', colour: 'blue', art: THINGS.car }, { name: 'present', colour: 'blue', art: OBJECTS.present },
  { name: 'frog', colour: 'green', art: MORE_ANIMALS.frog }, { name: 'leaf', colour: 'green', art: OBJECTS.leaf },
  { name: 'block', colour: 'green', art: OBJECTS.block },
  { name: 'fish', colour: 'orange', art: THINGS.fish }, { name: 'carrot', colour: 'orange', art: OBJECTS.carrot },
  { name: 'grapes', colour: 'purple', art: OBJECTS.grapes },
  { name: 'flower', colour: 'pink', art: OBJECTS.flower }, { name: 'pig', colour: 'pink', art: ANIMALS.pig },
  { name: 'party hat', colour: 'pink', art: OBJECTS.hat },
];

// ---- tools ----
export const Brush = () => <>
  <path d="M62 10 L84 32 L52 64 L36 48Z" fill="#a8693a" {...o()} />
  <path d="M36 48 L52 64 L44 72 L28 56Z" fill="#cfd8dc" {...o()} />
  <path d="M28 56 L44 72 Q30 92 10 90 Q8 70 28 56Z" fill="#e53935" {...o()} />
  <path d="M66 18 L76 28" {...s('#fff6e6', 2)} />
</>;
export const Bowl = ({ color }: { color: string }) => <>
  <ellipse cx="50" cy="40" rx="42" ry="12" fill={color} {...o()} />
  <path d="M8 40 Q10 88 50 90 Q90 88 92 40 Q80 52 50 52 Q20 52 8 40Z" fill="#fff6e6" {...o()} />
  <path d="M18 60 Q50 74 82 60" {...s('#5aa0e6', 2.4)} />
</>;
export const NewPage = () => <>
  <rect x="22" y="18" width="52" height="66" rx="4" fill="#fff6e6" transform="rotate(-8 48 51)" {...o()} />
  <rect x="30" y="14" width="52" height="66" rx="4" fill="#fff6e6" {...o()} />
  <path d="M56 34 V60 M43 47 H69" {...o(6)} />
</>;

/** Every animal face we can draw, by name. */
export const ALL_ANIMALS: Record<string, ReactNode> = { ...ANIMALS, ...MORE_ANIMALS };

// ---- fun ----
export const BubbleArt = () => <>
  <circle cx="50" cy="50" r="44" fill="#d4efff" fillOpacity=".45" {...o(3.5)} />
  <path d="M24 38 Q28 24 42 20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  <circle cx="70" cy="72" r="4" fill="#fff" opacity=".8" />
</>;
export const NOTE_COLOURS = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5'];
export const Xylophone = () => <>
  <path d="M10 30 L90 40 M10 74 L90 64" {...o(5)} />
  {NOTE_COLOURS.map((c, i) => (
    <rect key={c} x={14 + i * 15} y={20 + i * 3} width="12" height={64 - i * 6} rx="3" fill={c} {...o(3.5)} />
  ))}
  <path d="M62 92 L84 70" {...o(4)} /><circle cx="86" cy="68" r="6" fill="#f2b880" {...o(3)} />
</>;
export const PuzzlePiece = () => <>
  <path d="M14 26 H38 Q34 12 46 12 Q58 12 54 26 H78 V48 Q90 44 90 56 Q90 68 78 64 V86 H14 Z" fill="#f48fb1" {...o()} />
  <path d="M22 34 H70 V78 H22Z" {...s('#00000040', 2)} />
</>;
