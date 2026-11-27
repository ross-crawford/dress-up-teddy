import { ANCHORS, SLOTS, BAR, ITEMS, PYJAMAS, CLIPS } from './data.js';
import { art, teddySVG, rugSVG, buntingTile, feltDefs, furTones } from './art.js';
import { play, unlock, setVolume } from './audio.js';

const $ = s => document.querySelector(s);
const teddy = $('#teddy'), stage = $('#stage'), strip = $('#strip'), dlg = $('#parent');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const settings = { minutes: 10, volume: 0.8, ...(() => { try { return JSON.parse(localStorage.getItem('teddy-settings')); } catch {} })() };
const save = () => localStorage.setItem('teddy-settings', JSON.stringify(settings));

const slotById = id => SLOTS.find(s => s.id === id);
const byId = id => ITEMS.find(i => i.id === id);
const slotItems = id => ITEMS.filter(i => i.slot === id && !i.hidden);
const fresh = () => ({ fur: slotItems('fur')[0].id });
const nameOf = x => x.name || (x.id[0].toUpperCase() + x.id.slice(1)).replaceAll('-', ' ');
const labelled = x => `aria-label="${nameOf(x)}" data-tip="${nameOf(x)}"`;

let outfit = fresh(), openSlot = null, asleep = false, started = false;
let sessionTimer, faceTimer, spinTimer, lastTap = -Infinity;

// Build the scene, teddy (rug + breathing bear + clothing layers in draw order) and category buttons.
document.body.insertAdjacentHTML('afterbegin', feltDefs());
$('.bunting').style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(buntingTile())}")`;
teddy.innerHTML = `${rugSVG()}<div id="bear">${teddySVG()}</div><div id="fx"></div>`;
const bear = $('#bear'), fxLayer = $('#fx');
for (const s of SLOTS) if (s.anchor) bear.insertAdjacentHTML('beforeend', `<div class="layer" data-slot="${s.id}" hidden></div>`);
$('#bar').insertAdjacentHTML('afterbegin', BAR.map(id =>
  `<button data-act="slot" data-id="${id}" ${labelled(slotById(id))}>${art(slotItems(id)[0], slotById(id))}</button>`).join(''));
fit($('#bar'));

// Tiles crop to the item's own outline so a hat button is all hat.
function fit(root) {
  for (const svg of root.querySelectorAll('[data-act=slot] svg, [data-act=item] svg')) {
    const b = svg.getBBox(), p = 7;
    if (b.width) svg.setAttribute('viewBox', `${b.x - p} ${b.y - p} ${b.width + 2 * p} ${b.height + 2 * p}`);
  }
}

const layer = slot => bear.querySelector(`[data-slot="${slot}"]`);
const anchorOf = item => {
  const [x, y] = ANCHORS[item.anchor || slotById(item.slot).anchor] || [50, 60];
  return [x + (item.dx || 0), y + (item.dy || 0)];
};

function render() {
  const fur = byId(outfit.fur).color, [furLight, furDark] = furTones(fur);
  teddy.style.setProperty('--fur', fur);
  teddy.style.setProperty('--fur-light', furLight);
  teddy.style.setProperty('--fur-dark', furDark);
  for (const s of SLOTS) {
    if (!s.anchor) continue;
    const el = layer(s.id), item = byId(outfit[s.id]);
    el.hidden = !item;
    if (!item) { el.dataset.item = ''; el.classList.remove('unpop'); continue; }
    if (el.dataset.item === item.id) continue;
    el.dataset.item = item.id;
    el.classList.remove('unpop');
    const [x, y] = anchorOf(item);
    Object.assign(el.style, { left: `${x}%`, top: `${y}%`, width: `${item.w || s.w}%` });
    el.innerHTML = art(item, s);
  }
  if (strip.dataset.slot !== (openSlot || '')) {
    strip.dataset.slot = openSlot || '';
    strip.innerHTML = openSlot ? slotItems(openSlot).map((i, n) =>
      `<button data-act="item" data-id="${i.id}" ${labelled(i)} style="--i:${n}">${art(i, slotById(i.slot))}</button>`).join('') : '';
    fit(strip);
  }
  strip.querySelectorAll('button').forEach(b => b.classList.toggle('on', outfit[openSlot] === b.dataset.id));
  document.querySelectorAll('#bar [data-act=slot]').forEach(b => b.classList.toggle('open', b.dataset.id === openSlot));
}

function anim(el, cls) {
  el.classList.remove('wiggle', 'happy', 'yawn', 'splash', 'spin', 'pop', 'unpop');
  void el.offsetWidth; // restart the animation if the same class is re-added
  el.classList.add(cls);
}

function face(f, ms) {
  clearTimeout(faceTimer);
  teddy.dataset.face = f;
  if (ms) faceTimer = setTimeout(() => { teddy.dataset.face = asleep ? 'sleepy' : 'happy'; }, ms);
}

// Short-lived particles in the teddy's box; positions in %, travel in vmin.
const rnd = (a, b) => a + Math.random() * (b - a);
const BRIGHTS = ['#ffd36e', '#e8505b', '#5aa0e6', '#6cc070', '#f48fb1', '#9b7be0'];
function fx(cls, n, x, y, vars) {
  if (calm.matches) return;
  for (let i = 0; i < n; i++) {
    const el = document.createElement('i');
    el.className = `fx ${cls}`;
    el.style.cssText = `left:${x}%;top:${y}%;${vars(i)}`;
    fxLayer.append(el);
    setTimeout(() => el.remove(), 900);
  }
}

const sparkle = (item, n) => {
  const [x, y] = anchorOf(item);
  fx('sparkle', n, x, y, i => `--a:${i * (360 / n) + rnd(-12, 12)}deg;--d:${rnd(9, 15)}vmin;--c:${['#ffd36e', '#fff6e6', '#f48fb1', '#5aa0e6'][i % 4]};--delay:${rnd(0, 60)}ms`);
};

// `covers`: a onesie fills bottoms too, so wearing one takes off the other (in either direction).
function makeRoom(outfit, item) {
  for (const s of item.covers || []) delete outfit[s];
  for (const [s, id] of Object.entries(outfit)) if (byId(id).covers?.includes(item.slot)) delete outfit[s];
}

function wear(item) {
  makeRoom(outfit, item);
  outfit[item.slot] = item.id;
  render();
  play(item.voice || slotById(item.slot).voice);
  anim(bear, 'happy');
  face('giggle', 550);
  if (item.slot !== 'fur') anim(layer(item.slot), 'pop');
  sparkle(item, 8);
}

// Tapping the tile of something he's already wearing takes just that item off.
function takeOff(item) {
  play('off');
  face('surprised', 450);
  anim(layer(item.slot), 'unpop');
  sparkle(item, 5);
  setTimeout(() => { if (outfit[item.slot] === item.id) { delete outfit[item.slot]; render(); } }, 230);
}

const ACTIONS = {
  teddy() { play('giggle'); anim(bear, 'wiggle'); face('giggle', 600); },
  // Tapping a category opens its items; tapping it again closes them.
  slot(id) {
    openSlot = openSlot === id ? null : id;
    render();
    play('pop');
  },
  item(id) {
    const item = byId(id);
    outfit[item.slot] === id && item.slot !== 'fur' ? takeOff(item) : wear(item);
  },
  surprise() {
    const pick = {};
    for (const s of SLOTS) {
      const items = slotItems(s.id), item = items[Math.floor(Math.random() * items.length)];
      makeRoom(pick, item);
      pick[s.id] = item.id;
    }
    outfit = pick;
    play('giggle'); anim(bear, 'spin'); face('surprised', 600);
    fx('confetti', 28, 50, 45, i => `--x:${rnd(-45, 45)}vmin;--y:${rnd(-35, 25)}vmin;--r:${rnd(-540, 540)}deg;--c:${BRIGHTS[i % BRIGHTS.length]}`);
    // Swap the outfit while he's side-on, mid-spin.
    clearTimeout(spinTimer);
    spinTimer = setTimeout(() => {
      render();
      if (calm.matches) for (const s of SLOTS) if (s.anchor) anim(layer(s.id), 'pop');
    }, calm.matches ? 0 : 270);
  },
  bath() {
    outfit = { fur: outfit.fur };
    openSlot = null;
    render(); play('splash'); anim(stage, 'splash'); face('surprised', 600);
    fx('bubble', 14, 50, 80, () => `left:${rnd(12, 88)}%;top:${rnd(55, 95)}%;--s:${rnd(4, 10)}vmin;--y:${rnd(-45, -20)}vmin;--delay:${rnd(0, 120)}ms`);
  },
};

// Session: bedtime after N minutes. sessionTimer also holds the pyjama step, so wake() cancels both.
function startSession() {
  clearTimeout(sessionTimer);
  sessionTimer = setTimeout(bedtime, settings.minutes * 60000);
}
function bedtime() {
  clearTimeout(sessionTimer); // "Bedtime now" mustn't leave the session timer to fire a second bedtime later
  asleep = true; openSlot = null; render();
  play('yawn'); anim(bear, 'yawn'); face('yawn');
  sessionTimer = setTimeout(() => {
    outfit = { fur: outfit.fur, ...PYJAMAS };
    render(); face('sleepy');
    document.body.classList.add('asleep');
  }, 1800);
}
function wake() {
  asleep = false; document.body.classList.remove('asleep');
  outfit = fresh(); openSlot = null; render(); face('happy');
  if (started) startSession();
}

// All play taps go through here. click (not pointerdown) because only click counts as a user gesture for fullscreen/audio on touch.
document.addEventListener('click', e => {
  if (dlg.open) return;
  if (!started) { started = true; history.pushState(null, '', location.href); startSession(); }
  unlock();
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  const now = performance.now();
  if (now - lastTap < (asleep ? 2000 : 300)) return; // debounce mashing
  lastTap = now;
  if (asleep) return play('snore');
  const t = e.target.closest('[data-act]');
  ACTIONS[t?.dataset.act || 'teddy'](t?.dataset.id); // empty space giggles too: every tap does something
});

// Parent area: hold top-left corner 3s.
const minutes = $('#minutes'), volume = $('#volume'), corner = $('#corner');
let holdTimer;
const endHold = () => { clearTimeout(holdTimer); corner.classList.remove('holding'); };
corner.addEventListener('pointerdown', () => {
  corner.classList.add('holding'); // fills the ring over the same 3s
  holdTimer = setTimeout(() => {
    endHold();
    minutes.value = settings.minutes; volume.value = settings.volume;
    dlg.showModal();
  }, 3000);
});
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) corner.addEventListener(ev, endHold);
minutes.addEventListener('change', () => {
  settings.minutes = Math.min(120, Math.max(1, +minutes.value || 10));
  minutes.value = settings.minutes;
  save();
  if (started && !asleep) startSession();
});
volume.addEventListener('input', () => { settings.volume = +volume.value; setVolume(settings.volume); save(); });
$('#reset').addEventListener('click', () => { dlg.close(); wake(); });
$('#bedtime').addEventListener('click', () => { dlg.close(); unlock(); if (!asleep) bedtime(); });
setVolume(settings.volume);

// Lockdown where the browser allows it.
const inDialog = e => e.target.closest?.('#parent');
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault()); // iOS pinch
document.addEventListener('touchmove', e => { if (!inDialog(e)) e.preventDefault(); }, { passive: false });
addEventListener('popstate', () => history.pushState(null, '', location.href)); // Android back button

// Offline: SW caches core files itself; we hand it the data-driven assets.
navigator.serviceWorker?.register('sw.js');
navigator.serviceWorker?.ready.then(r => r.active?.postMessage([
  ...ITEMS.filter(i => i.img).map(i => i.img),
  ...CLIPS.map(c => `audio/${c}.mp3`),
]));

render();
