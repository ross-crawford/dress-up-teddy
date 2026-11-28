// Felt-and-stitch artwork for the hub and games, drawn in the same style as teddy's art.js:
// ink outlines, flat felt fills, dashed stitching, and the shared #felt grain filter (added once in the root layout).
import type { ReactNode } from 'react';

export const INK = '#4a2a1a';
const o = (w = 4.5) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });
const s = (c: string, w = 1.8) => ({ fill: 'none', stroke: c, strokeWidth: w, strokeDasharray: '4 3.5', strokeLinecap: 'round' as const });

export const Felt = ({ children, box = '0 0 100 100' }: { children: ReactNode; box?: string }) => (
  <svg viewBox={box} className="art" aria-hidden="true"><g filter="url(#felt)">{children}</g></svg>
);

export function starPath(cx: number, cy: number, R: number, r = R * 0.48, n = 5) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI / n) * i - Math.PI / 2, rad = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
}

const eyes = (y: number, l = 40, r = 60, rad = 4) => [l, r].map(x => (
  <g key={x}><circle cx={x} cy={y} r={rad} fill={INK} /><circle cx={x + 1.4} cy={y - 1.5} r={rad * 0.35} fill="#fff" /></g>
));

// ---- things to count ----
export const THINGS: Record<string, ReactNode> = {
  apple: <>
    <path d="M50 30 Q50 18 56 12" fill="none" {...o()} />
    <path d="M52 24 Q64 10 76 17 Q66 29 52 24Z" fill="#6cc070" {...o(3.5)} />
    <path d="M50 30 C38 20 14 24 14 50 C14 76 34 90 50 84 C66 90 86 76 86 50 C86 24 62 20 50 30Z" fill="#e8505b" {...o()} />
    <path d="M26 50 Q26 36 38 33" {...s('#fff6e6', 2.2)} />
  </>,
  duck: <>
    <path d="M80 56 L94 46 L90 66Z" fill="#ffd36e" {...o(3.5)} />
    <ellipse cx="54" cy="64" rx="32" ry="21" fill="#ffd36e" {...o()} />
    <path d="M20 36 L6 40 L20 46Z" fill="#fb8c00" {...o(3.5)} />
    <circle cx="34" cy="37" r="16" fill="#ffd36e" {...o()} />
    <path d="M46 60 Q62 50 76 60 Q62 72 46 60Z" fill="#f2b84b" {...o(3)} />
    <circle cx="30" cy="34" r="3.2" fill={INK} />
    <path d="M30 70 Q54 82 76 70" {...s('#c9844a')} />
  </>,
  star: <>
    <path d={starPath(50, 54, 44)} fill="#ffd36e" {...o()} />
    <path d={starPath(50, 54, 31)} {...s('#c9844a', 2)} />
  </>,
  car: <>
    <path d="M12 66 L12 54 Q14 46 22 46 L30 46 L38 32 Q40 28 46 28 L66 28 Q72 28 75 32 L84 46 Q92 47 92 55 L92 66Z" fill="#5aa0e6" {...o()} />
    <path d="M42 34 L36 46 L55 46 L55 34Z M61 34 L61 46 L78 46 L71 34Z" fill="#d4efff" {...o(3)} />
    <path d="M18 58 H86" {...s('#2f6fae', 2)} />
    {[30, 74].map(x => <g key={x}><circle cx={x} cy="68" r="11" fill={INK} /><circle cx={x} cy="68" r="4.5" fill="#fff6e6" /></g>)}
  </>,
  banana: <>
    <path d="M18 28 L13 18 M86 72 L92 76" {...o(5)} />
    <path d="M18 28 Q22 78 72 80 Q88 78 86 72 Q48 70 30 24 Q24 18 18 28Z" fill="#ffe066" {...o()} />
    <path d="M28 40 Q36 66 66 73" {...s('#c9a020', 2)} />
  </>,
  fish: <>
    <path d="M70 50 L90 32 L86 50 L90 68Z" fill="#f48fb1" {...o()} />
    <path d="M12 50 Q36 18 72 50 Q36 82 12 50Z" fill="#fb8c00" {...o()} />
    <path d="M42 36 Q50 50 42 64" {...s('#fff6e6', 2.2)} />
    <circle cx="28" cy="46" r="3.6" fill={INK} />
  </>,
};

export const PLURAL: Record<string, string> = { apple: 'apples', duck: 'ducks', star: 'stars', car: 'cars', banana: 'bananas', fish: 'fish' };
export const counted = (n: number, thing: string) => `${n} ${n === 1 ? thing : PLURAL[thing]}`;

// ---- animal faces ----
const WOOL: [number, number, number][] = [[30, 34, 14], [50, 26, 15], [70, 34, 14], [79, 54, 13], [21, 54, 13], [32, 72, 13], [68, 72, 13], [50, 78, 13]];
export const ANIMALS: Record<string, ReactNode> = {
  cow: <>
    <ellipse cx="20" cy="42" rx="13" ry="7" transform="rotate(-20 20 42)" fill="#fff6e6" {...o()} />
    <ellipse cx="80" cy="42" rx="13" ry="7" transform="rotate(20 80 42)" fill="#fff6e6" {...o()} />
    <circle cx="35" cy="22" r="6" fill="#f2b880" {...o(3.5)} /><circle cx="65" cy="22" r="6" fill="#f2b880" {...o(3.5)} />
    <ellipse cx="50" cy="52" rx="27" ry="30" fill="#fff6e6" {...o()} />
    <path d="M54 31 Q64 29 68 38 Q62 45 55 39Z" fill={INK} />
    <ellipse cx="50" cy="70" rx="23" ry="15" fill="#f8b4c0" {...o()} />
    {eyes(46)}
    <ellipse cx="42" cy="70" rx="3" ry="4.5" fill={INK} /><ellipse cx="58" cy="70" rx="3" ry="4.5" fill={INK} />
  </>,
  pig: <>
    <path d="M26 32 L20 10 L42 22Z M74 32 L80 10 L58 22Z" fill="#f48fb1" {...o()} />
    <circle cx="50" cy="54" r="33" fill="#f8b4c0" {...o()} />
    <ellipse cx="50" cy="64" rx="15" ry="11" fill="#f48fb1" {...o()} />
    <ellipse cx="45" cy="64" rx="2.6" ry="4" fill={INK} /><ellipse cx="55" cy="64" rx="2.6" ry="4" fill={INK} />
    {eyes(44, 38, 62)}
    <ellipse cx="28" cy="58" rx="6" ry="4" fill="#e8505b" opacity=".35" /><ellipse cx="72" cy="58" rx="6" ry="4" fill="#e8505b" opacity=".35" />
  </>,
  dog: <>
    <ellipse cx="50" cy="52" rx="29" ry="31" fill="#d39a66" {...o()} />
    <path d="M26 28 Q6 32 12 66 Q24 68 30 48Z M74 28 Q94 32 88 66 Q76 68 70 48Z" fill="#8a5a3a" {...o()} />
    <ellipse cx="50" cy="68" rx="17" ry="13" fill="#f2d3b0" {...o()} />
    <ellipse cx="50" cy="61" rx="6.5" ry="4.5" fill={INK} />
    <path d="M50 65 V71 M43 72 Q50 77 57 72" fill="none" {...o(3)} />
    {eyes(46)}
  </>,
  cat: <>
    <path d="M24 44 L20 12 L46 32Z M76 44 L80 12 L54 32Z" fill="#f2a35a" {...o()} />
    <path d="M27 36 L25 22 L38 31Z M73 36 L75 22 L62 31Z" fill="#f8b4c0" />
    <ellipse cx="50" cy="56" rx="31" ry="28" fill="#f2a35a" {...o()} />
    <path d="M50 30 V38 M41 32 L43 39 M59 32 L57 39" fill="none" stroke="#c97a35" strokeWidth="3" strokeLinecap="round" />
    {[40, 60].map(x => <ellipse key={x} cx={x} cy="51" rx="4" ry="5.5" fill={INK} />)}
    <path d="M45 61 L55 61 L50 66Z" fill="#f48fb1" {...o(2.5)} />
    <path d="M50 66 Q46 71 42 68 M50 66 Q54 71 58 68 M32 62 H14 M32 67 L15 73 M68 62 H86 M68 67 L85 73" fill="none" {...o(2.5)} />
  </>,
  duck: <>
    <path d="M47 20 Q48 8 57 12" fill="none" {...o(4)} />
    <circle cx="50" cy="48" r="30" fill="#ffd36e" {...o()} />
    <ellipse cx="50" cy="66" rx="20" ry="9" fill="#fb8c00" {...o()} />
    <path d="M32 66 H68" {...o(2.5)} />
    {eyes(44)}
  </>,
  sheep: <>
    {WOOL.map(([x, y, r]) => <circle key={`o${x}${y}`} cx={x} cy={y} r={r} fill="#fff6e6" stroke={INK} strokeWidth="9" />)}
    {WOOL.map(([x, y, r]) => <circle key={`f${x}${y}`} cx={x} cy={y} r={r} fill="#fff6e6" />)}
    <ellipse cx="28" cy="50" rx="11" ry="5" transform="rotate(-25 28 50)" fill="#6b4a3a" {...o(3)} />
    <ellipse cx="72" cy="50" rx="11" ry="5" transform="rotate(25 72 50)" fill="#6b4a3a" {...o(3)} />
    <ellipse cx="50" cy="56" rx="16" ry="20" fill="#6b4a3a" {...o()} />
    <circle cx="44" cy="52" r="3.5" fill="#fff6e6" /><circle cx="56" cy="52" r="3.5" fill="#fff6e6" />
    <path d="M45 66 Q50 70 55 66" fill="none" stroke="#fff6e6" strokeWidth="2.5" strokeLinecap="round" />
  </>,
};

// ---- shapes (sewn felt pieces, plus a stitched outline showing where each one goes) ----
export const SHAPES: Record<string, string> = {
  circle: 'M50 8 A42 42 0 1 1 49.9 8Z',
  square: 'M14 10 H86 Q90 10 90 14 V86 Q90 90 86 90 H14 Q10 90 10 86 V14 Q10 10 14 10Z',
  triangle: 'M50 8 L94 90 H6Z',
  star: starPath(50, 54, 46),
  heart: 'M50 88 C10 60 4 38 18 22 C30 10 46 16 50 30 C54 16 70 10 82 22 C96 38 90 60 50 88Z',
};
const inset = (d: string, c: string) => <path d={d} transform="translate(50 50) scale(.76) translate(-50 -50)" {...s(c, 2.2)} />;
export const Shape = ({ name, color = '#ffd36e' }: { name: string; color?: string }) => (
  <Felt><path d={SHAPES[name]} fill={color} {...o()} />{inset(SHAPES[name], '#00000045')}</Felt>
);
export const ShapeOutline = ({ name }: { name: string }) => (
  <svg viewBox="0 0 100 100" className="art" aria-hidden="true">
    <path d={SHAPES[name]} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="9 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Blob = ({ color }: { color: string }) => (
  <Felt>
    <path d="M50 10 C74 8 90 26 90 48 C92 72 74 90 50 90 C26 92 10 74 10 50 C8 26 26 12 50 10Z" fill={color} {...o()} />
    <path d="M50 22 C68 21 79 34 78 49 C79 67 66 78 50 78 C33 79 22 66 22 50 C21 33 33 23 50 22Z" {...s('#00000040', 2)} />
  </Felt>
);

// ---- hub icons ----
export const ICONS: Record<string, ReactNode> = {
  balloon: <>
    <path d="M50 78 Q40 86 52 96" fill="none" {...o(3)} />
    <path d="M45 78 L55 78 L50 71Z" fill="#c0303b" {...o(3)} />
    <path d="M50 8 C30 8 20 24 20 40 C20 58 38 71 50 72 C62 71 80 58 80 40 C80 24 70 8 50 8Z" fill="#e8505b" {...o()} />
    <path d="M32 36 Q33 24 44 19" {...s('#fff6e6', 2.2)} />
  </>,
  numbers: <>
    {([['1', 20, '#e8505b'], ['2', 50, '#5aa0e6'], ['3', 80, '#6cc070']] as const).map(([n, x, c]) => (
      <text key={n} x={x} y="70" textAnchor="middle" fontSize="54" fontWeight="800" fill={c} stroke={INK} strokeWidth="4.5"
        paintOrder="stroke" style={{ fontFamily: 'var(--font-baloo)' }}>{n}</text>
    ))}
  </>,
  palette: <>
    <circle cx="36" cy="40" r="21" fill="#e8505b" {...o()} />
    <circle cx="64" cy="40" r="21" fill="#ffd36e" {...o()} />
    <circle cx="50" cy="64" r="21" fill="#5aa0e6" {...o()} />
  </>,
  shapes: <>
    <path d="M60 10 L92 66 H28Z" fill="#ffd36e" {...o()} />
    <circle cx="32" cy="64" r="22" fill="#5aa0e6" {...o()} />
  </>,
  rocket: <>
    <path d="M38 70 Q30 92 50 98 Q70 92 62 70Z" fill="#ffd36e" {...o(3.5)} />
    <path d="M44 70 Q40 86 50 90 Q60 86 56 70Z" fill="#fb8c00" />
    <path d="M34 50 L18 74 L36 70Z M66 50 L82 74 L64 70Z" fill="#e8505b" {...o()} />
    <path d="M50 4 C66 16 70 40 66 72 H34 C30 40 34 16 50 4Z" fill="#fff6e6" {...o()} />
    <path d="M42 14 Q50 6 58 14" fill="#e8505b" {...o(3.5)} />
    <circle cx="50" cy="38" r="9" fill="#5aa0e6" {...o(3.5)} />
    <path d="M40 60 H60" {...s('#c9844a', 2)} />
  </>,
  plate: <>
    <ellipse cx="50" cy="56" rx="46" ry="30" fill="#fff6e6" {...o()} />
    <ellipse cx="50" cy="56" rx="32" ry="19" {...s('#5aa0e6', 2.4)} />
  </>,
  cow: ANIMALS.cow,
  pig: ANIMALS.pig,
  apple: THINGS.apple,
  star: THINGS.star,
};
