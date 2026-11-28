'use client';
import { useState } from 'react';
import { unlock } from './actions';
import { wobble } from '@/lib/fx';
import { APP_NAME } from '@/lib/games';

// Grown-ups' gate: the same felt world, dimmed, with sewing-button keys.
export default function Unlock() {
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);

  async function press(d: string, el: HTMLElement) {
    const next = code + d;
    setCode(next);
    setWrong(false);
    if (next.length < 4) return;
    if (!(await unlock(next))) {
      wobble(el.closest('.panel')!);
      setCode('');
      setWrong(true);
    }
  }

  return (
    <div className="room dim">
      <main className="panel unlock">
        <p className="app-name">{APP_NAME}</p>
        <h1>Grown-ups only</h1>
        <p>{wrong ? 'That code didn’t match. Try again.' : 'Enter the 4-digit code'}</p>
        <div className="dots" aria-label={`${code.length} of 4 digits entered`}>
          {[0, 1, 2, 3].map(i => <span key={i} className={i < code.length ? 'on' : ''} />)}
        </div>
        <div className="keypad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(d => (
            <button key={d} onClick={e => press(d, e.currentTarget)}>{d}</button>
          ))}
        </div>
      </main>
    </div>
  );
}
