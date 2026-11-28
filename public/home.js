// Hold-to-go-home button, shared by the React games and vanilla teddy. A 2s hold so toddler taps don't exit.
// A felt house on a cream patch; a red ring fills round it while held.
// One clock drives both the ring and the navigation, so the ring can never fill without going home
// (the old CSS-transition ring could jump to full on browsers that can't animate custom properties).
(() => {
  if (document.getElementById('home')) return;
  const HOLD = 2000;
  document.head.insertAdjacentHTML('beforeend', `<style>
    #home { position: fixed; z-index: 50; top: max(10px, env(safe-area-inset-top)); right: max(10px, env(safe-area-inset-right));
      width: 64px; height: 64px; padding: 6px; border-radius: 50%; border: 4px solid #4a2a1a; cursor: pointer;
      background: radial-gradient(circle, #fff6e6 0 62%, transparent 63%), conic-gradient(#e8505b calc(var(--p, 0) * 1%), #fff6e6 0);
      box-shadow: 0 5px 0 rgb(74 42 26 / .28); opacity: .75; touch-action: none; user-select: none; -webkit-user-select: none;
      -webkit-touch-callout: none; }
    #home svg { display: block; width: 100%; height: 100%; pointer-events: none; }
    #home.holding { opacity: 1; }
    #home:focus-visible { outline: 5px solid #4a2a1a; outline-offset: 4px; }
  </style>`);
  const b = document.createElement('button');
  b.id = 'home';
  b.setAttribute('aria-label', 'Home (press and hold)');
  b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><g filter="url(#felt)" stroke="#4a2a1a" stroke-width="6" stroke-linejoin="round">
    <rect x="24" y="44" width="52" height="40" rx="3" fill="#ffd36e"/>
    <path d="M12 50 L50 16 L88 50 Z" fill="#e8505b"/>
    <rect x="42" y="60" width="16" height="24" rx="2" fill="#c9844a"/></g></svg>`;

  let raf = 0, start = 0;
  const draw = p => b.style.setProperty('--p', String(Math.round(p * 100)));
  const tick = now => {
    const p = Math.min(1, (now - start) / HOLD);
    draw(p);
    if (p >= 1) return location.assign('/');
    raf = requestAnimationFrame(tick);
  };
  const begin = () => {
    if (raf) return;
    start = performance.now();
    b.classList.add('holding');
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    b.classList.remove('holding');
    draw(0);
  };

  b.addEventListener('pointerdown', e => {
    e.stopPropagation(); // games shouldn't treat the hold as a tap
    b.setPointerCapture(e.pointerId); // a wobbly finger sliding off the edge still counts as holding
    begin();
  });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, stop);
  // Keyboard: hold Enter or Space.
  b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); begin(); } });
  b.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') stop(); });
  b.addEventListener('blur', stop);
  b.addEventListener('contextmenu', e => e.preventDefault());
  document.body.append(b);
})();
