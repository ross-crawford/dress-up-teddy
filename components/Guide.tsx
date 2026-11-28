'use client';
import { useRef, useState } from 'react';
// The same teddy as the dress-up game, drawn by its own art code so he stays one character everywhere.
import { teddySVG, furTones } from '@/public/games/teddy/art.js';
import { Felt, starPath } from './felt';

type Mood = 'happy' | 'yay' | 'hmm';
const FACE = { happy: 'happy', yay: 'giggle', hmm: 'surprised' };
const FUR = '#e0a050';
const [furLight, furDark] = furTones(FUR);
const bear = teddySVG();
const furVars = { '--fur': FUR, '--fur-light': furLight, '--fur-dark': furDark } as React.CSSProperties;

/** Teddy's whole body. face: happy | giggle | surprised | yawn | sleepy (the faces drawn in art.js). */
export const TeddyBody = ({ face = 'happy', className = '' }: { face?: string; className?: string }) => (
  <span className={`teddy-body ${className}`} data-face={face} style={furVars} dangerouslySetInnerHTML={{ __html: bear }} />
);

export function useGuide() {
  const [mood, setMood] = useState<Mood>('happy');
  const [beat, setBeat] = useState(0); // bumps on every reaction so the same mood twice still replays its animation
  const timer = useRef<number>(undefined);
  const react = (m: Mood) => {
    setMood(m);
    setBeat(b => b + 1);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMood('happy'), m === 'yay' ? 1600 : 1100);
  };
  return { mood, beat, react };
}

// Teddy peeks over the bottom-left of each game page. Tapping him repeats what he last asked.
export function Guide({ mood, beat, onTap }: { mood: Mood; beat: number; onTap?: () => void }) {
  return (
    <button className="guide" aria-label="Teddy: say it again" onClick={onTap}>
      <span key={beat} className="guide-bear" data-mood={mood}>
        <TeddyBody face={FACE[mood]} />
      </span>
      {mood === 'yay' && (
        <span key={`s${beat}`} className="sparks">
          {['#ffd36e', '#f48fb1', '#5aa0e6'].map(c => (
            <Felt key={c}><path d={starPath(50, 52, 44)} fill={c} stroke="#4a2a1a" strokeWidth="6" strokeLinejoin="round" /></Felt>
          ))}
        </span>
      )}
    </button>
  );
}
