'use client';
import { useRef, useState } from 'react';
import { wobble } from '@/lib/fx';

// Drag-and-drop for little fingers, with a tap fallback: tap a piece to pick it up, then tap where it goes.
// (The tap route is also how keyboard users play.) onDrop returns true if the piece belongs there;
// otherwise the piece wobbles and slides home. The game owns what "placed" means (usually removing the piece).
export function useDrop(onDrop: (piece: string, target: string) => boolean) {
  const [held, setHeld] = useState<string | null>(null);
  const drag = useRef<{ id: string; x: number; y: number; moved: boolean } | null>(null);

  const reject = (el: HTMLElement) => {
    const from = el.style.translate || '0px 0px';
    el.style.translate = '';
    el.animate([{ translate: from }, { translate: '0px 0px' }], { duration: 260, easing: 'ease-out' });
    wobble(el);
  };

  const piece = (id: string) => ({
    'data-piece': id,
    'aria-pressed': held === id,
    onPointerDown(e: React.PointerEvent<HTMLElement>) {
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { id, x: e.clientX, y: e.clientY, moved: false };
    },
    onPointerMove(e: React.PointerEvent<HTMLElement>) {
      const d = drag.current;
      if (!d || d.id !== id) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) < 10) return; // a tap, not a drag (yet)
      d.moved = true;
      e.currentTarget.classList.add('dragging');
      e.currentTarget.style.translate = `${dx}px ${dy}px`;
    },
    onPointerUp(e: React.PointerEvent<HTMLElement>) {
      const d = drag.current, el = e.currentTarget;
      drag.current = null;
      if (!d || d.id !== id) return;
      el.classList.remove('dragging');
      if (!d.moved) { setHeld(h => (h === id ? null : id)); return; }
      // Look under the finger, not under the piece we're carrying.
      el.style.visibility = 'hidden';
      const target = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-drop]')?.dataset.drop;
      el.style.visibility = '';
      setHeld(null);
      if (target && onDrop(id, target)) el.style.translate = '';
      else reject(el);
    },
    onPointerCancel(e: React.PointerEvent<HTMLElement>) {
      drag.current = null;
      e.currentTarget.classList.remove('dragging');
      e.currentTarget.style.translate = '';
    },
    onClick(e: React.MouseEvent<HTMLElement>) {
      if (e.detail === 0) setHeld(h => (h === id ? null : id)); // keyboard Enter/Space
    },
  });

  const target = (id: string) => ({
    'data-drop': id,
    onClick() {
      if (!held) return;
      const el = document.querySelector<HTMLElement>(`[data-piece="${CSS.escape(held)}"]`);
      if (!onDrop(held, id) && el) wobble(el);
      setHeld(null);
    },
  });

  return { piece, target, held };
}
