// Hold-to-go-home button, shared by the React games and vanilla teddy. A 2s hold so toddler taps don't exit.
(() => {
  if (document.getElementById('home')) return;
  document.head.insertAdjacentHTML('beforeend', `<style>
    @property --p { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
    #home { position: fixed; z-index: 50; top: max(12px, env(safe-area-inset-top)); right: max(12px, env(safe-area-inset-right));
      width: 60px; height: 60px; border-radius: 50%; border: 3px solid #4a2a1a; font-size: 28px; opacity: .6;
      background: conic-gradient(#e8505b var(--p), #fff 0); touch-action: none; user-select: none; -webkit-user-select: none; }
    #home.holding { opacity: 1; --p: 100%; transition: --p 2s linear; }
  </style>`);
  const b = document.createElement('button');
  b.id = 'home';
  b.textContent = '🏠';
  b.setAttribute('aria-label', 'Home (press and hold)');
  let timer;
  const stop = () => { clearTimeout(timer); b.classList.remove('holding'); };
  b.addEventListener('pointerdown', e => {
    e.stopPropagation(); // games shouldn't treat the hold as a tap
    b.classList.add('holding');
    timer = setTimeout(() => location.assign('/'), 2000);
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, stop);
  b.addEventListener('contextmenu', e => e.preventDefault());
  document.body.append(b);
})();
