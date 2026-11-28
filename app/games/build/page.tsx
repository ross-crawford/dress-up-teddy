'use client';
import { useEffect, useState } from 'react';
import { an, bounce, say, speakTime, withAnswer, wobble } from '@/lib/fx';
import { chime, pop } from '@/lib/sound';
import { INK, SHAPES, Shape } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// Building pictures from shapes: the picture is stitched outlines; the glowing one is next.
// Pick the shape that fits it, piece by piece, until the picture is built.
type Part = { shape: string; x: number; y: number; w: number; h: number; color: string; flip?: boolean };
const PICTURES: { name: string; parts: Part[] }[] = [
  { name: 'house', parts: [
    { shape: 'square', x: 24, y: 46, w: 52, h: 46, color: '#ffd36e' },
    { shape: 'triangle', x: 16, y: 10, w: 68, h: 40, color: '#e53935' },
    { shape: 'square', x: 42, y: 66, w: 16, h: 26, color: '#a8693a' },
  ] },
  { name: 'ice cream', parts: [
    { shape: 'triangle', x: 32, y: 44, w: 36, h: 52, color: '#e0a050', flip: true },
    { shape: 'circle', x: 26, y: 8, w: 48, h: 48, color: '#f48fb1' },
  ] },
  { name: 'snowman', parts: [
    { shape: 'circle', x: 24, y: 46, w: 52, h: 52, color: '#fffdf7' },
    { shape: 'circle', x: 32, y: 14, w: 36, h: 36, color: '#fffdf7' },
    { shape: 'triangle', x: 38, y: 0, w: 24, h: 18, color: '#4a2a1a' },
  ] },
  { name: 'tree', parts: [
    { shape: 'square', x: 42, y: 66, w: 16, h: 30, color: '#a8693a' },
    { shape: 'triangle', x: 16, y: 6, w: 68, h: 64, color: '#43a047' },
    { shape: 'star', x: 40, y: -4, w: 20, h: 20, color: '#ffd36e' },
  ] },
  { name: 'car', parts: [
    { shape: 'square', x: 8, y: 36, w: 84, h: 32, color: '#e53935' },
    { shape: 'square', x: 26, y: 14, w: 40, h: 26, color: '#90caf9' },
    { shape: 'circle', x: 14, y: 58, w: 26, h: 26, color: '#4a2a1a' },
    { shape: 'circle', x: 60, y: 58, w: 26, h: 26, color: '#4a2a1a' },
  ] },
];
const NAMES = Object.keys(SHAPES);
const place = (p: Part) => `translate(${p.x} ${p.y}) scale(${p.w / 100} ${p.h / 100})${p.flip ? ' rotate(180 50 50)' : ''}`;

export default function Build() {
  const [pic, setPic] = useState(0);
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<string[]>([]);
  const guide = useGuide();
  const picture = PICTURES[pic], part = picture.parts[step], done = step >= picture.parts.length;

  const ask = (p: Part) => say(`Find the ${p.shape}!`);
  useEffect(() => {
    setChoices(withAnswer(NAMES, picture.parts[0].shape, 3));
    say(`Let's build ${an(picture.name)}! Find the ${picture.parts[0].shape}!`);
  }, [pic]); // eslint-disable-line react-hooks/exhaustive-deps

  function tap(n: string, el: HTMLElement) {
    if (done) return;
    if (n !== part.shape) { wobble(el); guide.react('hmm'); ask(part); return; }
    bounce(el);
    pop();
    const next = step + 1;
    setStep(next);
    if (next < picture.parts.length) {
      setChoices(withAnswer(NAMES, picture.parts[next].shape, 3));
      ask(picture.parts[next]);
      return;
    }
    guide.react('yay');
    chime();
    const line = `You built ${an(picture.name)}!`;
    say(line);
    setTimeout(() => { setStep(0); setPic((pic + 1) % PICTURES.length); }, speakTime(line) + 600);
  }

  return (
    <GamePage category="shapes" guide={<Guide {...guide} onTap={() => (done ? say(`${an(picture.name)}!`) : ask(part))} />}>
      <svg viewBox="-6 -10 112 112" className="canvas build" role="img" aria-label={`${picture.name}, ${step} of ${picture.parts.length} pieces`}>
        <g filter="url(#felt)">
          {picture.parts.map((p, i) => (
            <g key={`${pic}-${i}`} transform={place(p)}>
              <path d={SHAPES[p.shape]} vectorEffect="non-scaling-stroke" strokeLinejoin="round"
                className={i < step ? 'part placed' : i === step ? 'part next' : 'part'}
                fill={i < step ? p.color : 'none'} stroke={INK} />
            </g>
          ))}
        </g>
      </svg>
      <div className="choices">
        {choices.map(n => <button key={n} className="patch" aria-label={n} onClick={e => tap(n, e.currentTarget)}><Shape name={n} /></button>)}
      </div>
    </GamePage>
  );
}
