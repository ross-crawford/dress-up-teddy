// Felt feeling faces, built from parts so the Make-a-face game can mix them.
// Each feeling is a clear, exaggerated combination a 2-year-old can read: eyebrows, eyes, mouth, plus one extra clue.
import { Felt, INK } from './felt';

const o = (w = 4.5) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });
const MOUTH = '#7a2e3a';

export const BROWS: Record<string, string | null> = {
  none: null,
  normal: 'M29 36 Q36 31 43 34 M57 34 Q64 31 71 36',
  worried: 'M28 38 Q37 36 43 29 M57 29 Q63 36 72 38',
  angry: 'M27 29 L44 38 M73 29 L56 38',
  raised: 'M28 29 Q36 21 44 27 M56 27 Q64 21 72 29',
};

const EYES: Record<string, React.ReactNode> = {
  dot: [37, 63].map(x => <g key={x}><circle cx={x} cy="48" r="5" fill={INK} /><circle cx={x + 1.8} cy="46" r="1.8" fill="#fff" /></g>),
  closed: <path d="M30 48 Q37 54 44 48 M56 48 Q63 54 70 48" fill="none" {...o(4)} />,
  wide: [37, 63].map(x => <g key={x}><circle cx={x} cy="48" r="8.5" fill="#fff" {...o(3)} /><circle cx={x} cy="49" r="3.5" fill={INK} /></g>),
  round: [37, 63].map(x => <g key={x}><circle cx={x} cy="47" r="7" fill={INK} /><circle cx={x + 2.4} cy="44.5" r="2.4" fill="#fff" /></g>),
};

export const MOUTHS: Record<string, React.ReactNode> = {
  flat: <path d="M40 70 H60" {...o(4)} />,
  smile: <><path d="M32 62 Q50 84 68 62 Q50 70 32 62Z" fill={MOUTH} {...o(3.5)} /><ellipse cx="50" cy="71" rx="6" ry="3" fill="#ff8fa0" /></>,
  frown: <path d="M35 76 Q50 62 65 76" fill="none" {...o(4.5)} />,
  teeth: <><rect x="36" y="63" width="28" height="12" rx="3" fill="#fff" {...o(3.5)} /><path d="M36 69 H64 M45 63 V75 M55 63 V75" {...o(2)} /></>,
  o: <ellipse cx="50" cy="70" rx="7" ry="9.5" fill={MOUTH} {...o(3.5)} />,
  wavy: <path d="M33 71 Q37 66 41.5 71 Q46 76 50 71 Q54 66 58.5 71 Q63 76 67 71" fill="none" {...o(4)} />,
  small: <ellipse cx="50" cy="70" rx="4.5" ry="3.5" fill={MOUTH} {...o(2.5)} />,
};

const EXTRAS: Record<string, React.ReactNode> = {
  cheeks: <><ellipse cx="25" cy="60" rx="7" ry="4.5" fill="#f08a7e" opacity=".7" /><ellipse cx="75" cy="60" rx="7" ry="4.5" fill="#f08a7e" opacity=".7" /></>,
  tear: <path d="M67 55 Q62 64 67 68 Q72 64 67 55Z" fill="#5aa0e6" {...o(2.5)} />,
  flush: <><ellipse cx="25" cy="58" rx="9" ry="6" fill="#e53935" opacity=".45" /><ellipse cx="75" cy="58" rx="9" ry="6" fill="#e53935" opacity=".45" /></>,
  sweat: <path d="M80 26 Q75 35 80 39 Q85 35 80 26Z" fill="#90caf9" {...o(2.5)} />,
  zzz: <path d="M74 10 H84 L74 20 H84 M88 2 H94 L88 8 H94" fill="none" {...o(3)} />,
};

export type Parts = { brows: string; eyes: string; mouth: string; extra?: string };
export const FEELINGS: Record<string, Parts & { line: string }> = {
  happy: { brows: 'normal', eyes: 'dot', mouth: 'smile', extra: 'cheeks', line: 'Happy! When I’m happy, I smile and laugh.' },
  sad: { brows: 'worried', eyes: 'dot', mouth: 'frown', extra: 'tear', line: 'Sad. When I’m sad, I might cry. A cuddle helps.' },
  angry: { brows: 'angry', eyes: 'dot', mouth: 'teeth', extra: 'flush', line: 'Angry! When I’m angry, I feel hot and cross. Big breaths help.' },
  scared: { brows: 'worried', eyes: 'wide', mouth: 'wavy', extra: 'sweat', line: 'Scared. When I’m scared, I want someone to hold my hand.' },
  surprised: { brows: 'raised', eyes: 'round', mouth: 'o', line: 'Surprised! Oh! I didn’t expect that!' },
  sleepy: { brows: 'none', eyes: 'closed', mouth: 'small', extra: 'zzz', line: 'Sleepy. Yawn! I need a rest.' },
};
export const FEELING_NAMES = Object.keys(FEELINGS);

// A range of felt skin tones, so the faces aren't all one person.
export const TONES = ['#f5d6b8', '#e8b48a', '#c98d5e', '#a86b45', '#7a4b2e'];

export function Face({ brows = 'normal', eyes = 'dot', mouth = 'flat', extra, tone = TONES[1] }: Partial<Parts> & { tone?: string }) {
  return (
    <Felt>
      <circle cx="50" cy="52" r="41" fill={tone} {...o()} />
      {extra && extra !== 'zzz' && EXTRAS[extra]}
      {BROWS[brows] && <path d={BROWS[brows]!} fill="none" {...o(5.5)} />}
      {EYES[eyes]}
      {MOUTHS[mouth]}
      {extra === 'zzz' && EXTRAS.zzz}
    </Felt>
  );
}

export const FeelingFace = ({ feel, tone }: { feel: string; tone?: string }) => {
  const { brows, eyes, mouth, extra } = FEELINGS[feel];
  return <Face brows={brows} eyes={eyes} mouth={mouth} extra={extra} tone={tone} />;
};
