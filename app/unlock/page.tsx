'use client';
import { useState } from 'react';
import { unlock } from './actions';
import { wobble } from '@/lib/fx';

export default function Unlock() {
  const [code, setCode] = useState('');

  async function press(d: string, el: HTMLElement) {
    const next = code + d;
    setCode(next);
    if (next.length < 4) return;
    if (!(await unlock(next))) {
      wobble(el.closest('main')!);
      setCode('');
    }
  }

  return (
    <main className="unlock">
      <h1>Grown-ups only</h1>
      <div className="dots" aria-label={`${code.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map(i => <span key={i} className={i < code.length ? 'on' : ''} />)}
      </div>
      <div className="keypad">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(d => (
          <button key={d} onClick={e => press(d, e.currentTarget)}>{d}</button>
        ))}
      </div>
    </main>
  );
}
