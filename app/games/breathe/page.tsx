'use client';
import { useEffect, useRef, useState } from 'react';
import { say } from '@/lib/fx';
import { chime } from '@/lib/sound';
import { Felt, ICONS } from '@/components/felt';
import { Guide, useGuide } from '@/components/Guide';
import GamePage from '@/components/GamePage';

// A calm-down game: press and hold the balloon to breathe in (it slowly fills),
// let go to breathe out (it slowly empties). Three full breaths and teddy says well done.
const IN_MS = 4000, OUT_MS = 4000, BREATHS = 3;
const HOW = 'Hold the balloon and breathe in. Let go and breathe out.';

export default function Breathe() {
  const [breaths, setBreaths] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle');
  const outTimer = useRef(0);
  const balloon = useRef<HTMLButtonElement>(null);
  const level = useRef(0), raf = useRef(0), dir = useRef<1 | -1>(-1), last = useRef(0), counted = useRef(false);
  const guide = useGuide();

  useEffect(() => {
    say(`When we feel cross or upset, slow breaths help. ${HOW}`);
    // One animation loop moves the balloon toward full (holding) or empty (let go).
    const tick = (now: number) => {
      const dt = last.current ? now - last.current : 0;
      last.current = now;
      level.current = Math.min(1, Math.max(0, level.current + (dir.current > 0 ? dt / IN_MS : -dt / OUT_MS)));
      balloon.current?.style.setProperty('--fill', level.current.toFixed(3));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const press = () => {
    if (dir.current > 0) return;
    dir.current = 1;
    counted.current = false;
    clearTimeout(outTimer.current);
    setPhase('in');
    say('Breathe in… slowly…');
  };
  const release = () => {
    if (dir.current < 0) return;
    dir.current = -1;
    setPhase('out');
    outTimer.current = window.setTimeout(() => setPhase('idle'), OUT_MS * level.current);
    if (level.current < 0.75) { say('Keep holding to fill the balloon all the way up.'); return; }
    if (counted.current) return;
    counted.current = true;
    const n = breaths + 1;
    if (n < BREATHS) { setBreaths(n); say('And breathe out… slowly…'); return; }
    setBreaths(BREATHS);
    guide.react('yay');
    chime();
    say('And breathe out. Well done! Nice and calm.');
    setTimeout(() => setBreaths(0), 5000);
  };

  return (
    <GamePage category="emotions" guide={<Guide {...guide} onTap={() => say(HOW)} />}>
      <div className="breaths" aria-label={`${breaths} of ${BREATHS} breaths`}>
        {Array.from({ length: BREATHS }, (_, i) => <span key={i} className={i < breaths ? 'on' : ''} />)}
      </div>
      <button ref={balloon} className={`balloon${phase === 'in' ? ' in' : ''}`} aria-label="Balloon: hold to breathe in"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); press(); }}
        onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
        onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } }}
        onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') release(); }}
        onContextMenu={e => e.preventDefault()}>
        <Felt>{ICONS.balloon}</Felt>
      </button>
      <p className="breathe-word" aria-live="polite">{{ idle: 'Hold the balloon', in: 'Breathe in…', out: 'Breathe out…' }[phase]}</p>
    </GamePage>
  );
}
