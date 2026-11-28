// Felt-and-stitch art. Everything is drawn in the teddy's own 200×200 coordinate space so clothes
// line up with his body; art() crops each item around its slot's anchor, so anchors still position it.
import { ANCHORS } from './data.js';

export const INK = '#4a2a1a';
const SW = 4.5;
const ol = (w = SW) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const st = (c, w = 1.8) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="4 3.5" stroke-linecap="round"`;
// A coloured line or frame with an ink outline (straps, ribbons, glasses).
const line = (d, c, w = 4.5, fill = 'none') =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w + 4.5}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// Felt grain. The filter region is a % of each shape's box: flat items (glasses, shoes, the rug) need a tall margin
// or their outlines get clipped; the big teddy body keeps a tight one because the texture costs per pixel.
const feltFilter = (id, [x, y, w, h]) => `<filter id="${id}" x="${x}%" y="${y}%" width="${w}%" height="${h}%">
  <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="4" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .24 0" result="dots"/>
  <feComposite in="dots" in2="SourceGraphic" operator="in" result="grain"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge></filter>`;
export const feltDefs = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  ${feltFilter('felt', [-15, -45, 130, 190])}${feltFilter('felt-body', [-5, -5, 110, 110])}</svg>`;

export function mix(hex, to, p) {
  const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
  return '#' + [16, 8, 0].map(s => Math.round(((a >> s) & 255) * (1 - p) + ((b >> s) & 255) * p).toString(16).padStart(2, '0')).join('');
}
const dark = (c, p = 0.3) => mix(c, '#3a2010', p);
const light = (c, p = 0.5) => mix(c, '#fff6e6', p);
export const furTones = c => [light(c, 0.55), dark(c, 0.35)];

function star(cx, cy, R, r = R * 0.48, n = 5) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = Math.PI / n * i - Math.PI / 2, rad = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
}

let uid = 0;
const clip = (d, inner) => { const id = `k${++uid}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const P = (d, fill, w) => `<path d="${d}" fill="${fill}" ${ol(w)}/>`;

// Shared clothing outlines.
const TEE = 'M66 116 Q78 108 88 112 Q100 122 112 112 Q122 108 134 116 L138 150 Q138 164 124 166 H76 Q62 164 62 150 Z';
const sleeves = c => `<ellipse cx="64" cy="125" rx="13.5" ry="17" transform="rotate(22 64 125)" fill="${c}" ${ol()}/>` +
  `<ellipse cx="136" cy="125" rx="13.5" ry="17" transform="rotate(-22 136 125)" fill="${c}" ${ol()}/>`;
const feet = f => f(77) + f(123);

// Each shape: h = crop height in teddy units (crop is centred on the anchor), or vb = its own viewBox.
export const SHAPES = {
  // ---- hats (head anchor) ----
  crown: { h: 92, draw: c => `
    ${P('M66 48 L62 14 L82 30 L100 4 L118 30 L138 14 L134 48 Q100 56 66 48Z', c)}
    <path d="M68 39 Q100 46 132 39" ${st(dark(c, .4))}/>
    ${[[62, 13], [100, 3], [138, 13]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" ${ol(3)}/>`).join('')}
    <circle cx="100" cy="43" r="5.5" fill="#e8505b" ${ol(3)}/><circle cx="81" cy="43" r="4" fill="#5aa0e6" ${ol(3)}/><circle cx="119" cy="43" r="4" fill="#6cc070" ${ol(3)}/>` },
  party: { h: 92, draw: (c, a) => {
    const cone = 'M80 50 L102 2 L124 50 Q102 58 80 50Z';
    return `<g transform="rotate(10 102 46)">${P(cone, c)}${clip(cone, `<path d="M80 38 H124 M80 22 H124" stroke="${a}" stroke-width="6"/>`)}
      ${P(cone, 'none')}<circle cx="102" cy="0" r="7" fill="${a}" ${ol(3.5)}/></g>`;
  } },
  bobble: { h: 92, draw: (c, a) => `<g transform="translate(0 -4)">
    ${P('M58 60 Q56 18 100 16 Q144 18 142 60 Z', c)}
    <path d="M80 24 Q75 40 76 54 M100 19 V54 M120 24 Q125 40 124 54" ${st(dark(c, .35))}/>
    ${P('M54 52 Q100 44 146 52 L147 66 Q100 58 53 66 Z', dark(c, .12))}
    <path d="M57 59 Q100 51 143 59" ${st(light(c, .5))}/>
    <circle cx="100" cy="14" r="13" fill="${a}" ${ol()}/><circle cx="100" cy="14" r="7.5" ${st(dark(a, .25))}/></g>` },
  sunhat: { h: 92, draw: (c, a) => `<g transform="translate(0 -9)">
    <ellipse cx="100" cy="52" rx="62" ry="13" fill="${c}" ${ol()}/><ellipse cx="100" cy="52" rx="52" ry="8.5" ${st(dark(c, .35))}/>
    ${P('M70 52 Q68 20 100 20 Q132 20 130 52 Z', c)}
    ${P('M70 42 Q100 48 130 42 L130.5 51 Q100 57 69.5 51 Z', a, 3)}
    ${[0, 72, 144, 216, 288].map(d => `<circle cx="${122 + 5.5 * Math.cos(d * Math.PI / 180)}" cy="${42 + 5.5 * Math.sin(d * Math.PI / 180)}" r="4.5" fill="#fff" ${ol(2.5)}/>`).join('')}
    <circle cx="122" cy="42" r="3.5" fill="#ffd36e" ${ol(2)}/></g>` },
  souwester: { h: 92, draw: c => `<g transform="translate(0 -7)">
    ${P('M64 52 Q62 16 100 16 Q138 16 136 52 Q100 44 64 52Z', c)}
    <path d="M100 17 V46 M82 20 Q76 34 76 48 M118 20 Q124 34 124 48" ${st(dark(c, .4))}/>
    ${P('M40 54 Q100 34 160 54 Q166 68 150 66 Q100 52 50 66 Q34 68 40 54Z', c)}
    <path d="M48 58 Q100 44 152 58" ${st(dark(c, .4))}/></g>` },
  chef: { h: 92, draw: c => `
    <circle cx="78" cy="26" r="15" fill="${c}" ${ol()}/><circle cx="122" cy="26" r="15" fill="${c}" ${ol()}/><circle cx="100" cy="16" r="19" fill="${c}" ${ol()}/>
    ${P('M72 32 H128 L126 54 Q100 60 74 54 Z', c)}<path d="M76 45 Q100 50 124 45" ${st('#c9b8a6')}/>` },
  nightcap: { h: 92, draw: (c, a) => {
    const cap = 'M62 56 Q60 16 100 12 Q140 10 158 44 Q144 32 130 32 Q138 44 138 56 Z';
    return `${P(cap, c)}${clip(cap, [[88, 34], [114, 24], [124, 44], [80, 50], [104, 46]].map(([x, y]) => `<path d="${star(x, y, 4.5)}" fill="${a}"/>`).join(''))}
      ${P('M56 50 Q97 42 140 50 L141 64 Q97 56 55 64 Z', '#fff6e6')}<circle cx="158" cy="46" r="8" fill="#fff6e6" ${ol(3.5)}/>`;
  } },

  // ---- face / neck / head accessories ----
  sunglasses: { h: 40, draw: c => {
    const lens = x => `M${x} 64 Q${x} 60 ${x + 4} 60 H${x + 28} Q${x + 32} 60 ${x + 32} 64 V70 Q${x + 32} 84 ${x + 16} 84 Q${x} 84 ${x} 70 Z`;
    return `${line('M64 64 L46 60', c, 4)}${line('M136 64 L154 60', c, 4)}${line('M96 66 Q100 61 104 66', c, 4)}
      ${line(lens(64), c, 4.5, '#2d2a3e')}${line(lens(104), c, 4.5, '#2d2a3e')}
      <path d="M70 76 L77 66 M110 76 L117 66" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  } },
  starglasses: { h: 40, draw: c => `
    ${line('M66 66 L46 60', c, 4)}${line('M134 66 L154 60', c, 4)}${line('M95 70 Q100 65 105 70', c, 4)}
    ${line(star(80, 72, 17, 9.5), c, 4.5, '#ffffff66')}${line(star(120, 72, 17, 9.5), c, 4.5, '#ffffff66')}` },
  specs: { h: 40, draw: c => `
    ${line('M68 68 L46 62', c, 3.5)}${line('M132 68 L154 62', c, 3.5)}${line('M92 70 Q100 64 108 70', c, 3.5)}
    ${line('M68 72 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0', c, 4, '#ffffff40')}${line('M108 72 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0', c, 4, '#ffffff40')}` },
  scarf: { h: 92, draw: (c, a) => {
    const band = 'M62 108 Q100 126 138 108 L140 122 Q100 140 60 122 Z', tail = 'M112 124 L128 120 L134 150 Q125 154 116 150 Z';
    return `${P(tail, c)}${clip(tail, `<path d="M110 134 H136 M110 143 H136" stroke="${a}" stroke-width="5"/>`)}${P(tail, 'none')}
      <path d="M118 152 v6 M123 153 v6 M128 153 v6 M132 151 v6" ${ol(2.5)}/>
      ${P(band, c)}${clip(band, `<path d="M74 100 V140 M90 100 V140 M110 100 V140 M126 100 V140" stroke="${a}" stroke-width="6"/>`)}${P(band, 'none')}`;
  } },
  bowtie: { h: 92, draw: (c, a) => `
    ${P('M100 116 L80 104 Q75 116 80 128 Z', c)}${P('M100 116 L120 104 Q125 116 120 128 Z', c)}
    ${[[86, 111], [87, 121], [114, 111], [113, 121]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${a}"/>`).join('')}
    <rect x="94" y="110" width="12" height="12" rx="4" fill="${dark(c, .15)}" ${ol(3)}/>` },
  hairbow: { h: 40, draw: c => `<g transform="rotate(14 124 40)">
    ${line('M122 42 L116 52', c, 4)}${line('M126 42 L132 52', c, 4)}
    ${P('M124 40 Q108 24 104 36 Q102 50 124 40Z', c, 3.5)}${P('M124 40 Q140 24 144 36 Q146 50 124 40Z', c, 3.5)}
    <circle cx="124" cy="40" r="5" fill="${dark(c, .15)}" ${ol(3)}/></g>` },

  // ---- tops (torso anchor) ----
  jumper: { h: 110, draw: (c, a) => `${sleeves(c)}${P(TEE, c)}
    ${clip(TEE, `<path d="M62 132 H138 M62 148 H138" stroke="${a}" stroke-width="7"/>`)}${P(TEE, 'none')}
    <path d="M64 157 Q100 162 136 157" ${st(dark(c, .35))}/><path d="M89 115 Q100 125 111 115" ${st(dark(c, .35))}/>` },
  startee: { h: 110, draw: (c, a) => `${sleeves(c)}${P(TEE, c)}
    <path d="${star(100, 142, 15, 7)}" fill="${a}" ${ol(3)}/><path d="M89 115 Q100 125 111 115" ${st(dark(c, .35))}/>` },
  mac: { h: 110, draw: c => {
    // Hip-length so bottoms still show underneath.
    const body = 'M66 116 Q78 108 88 112 Q100 122 112 112 Q122 108 134 116 L141 164 Q100 172 59 164 Z';
    return `${sleeves(c)}${P(body, c)}<path d="M100 121 V168" ${ol(2.5)}/>
      ${[131, 144, 157].map(y => `<rect x="103" y="${y - 2.5}" width="9" height="5" rx="2.5" fill="#a8693a" ${ol(2)}/>`).join('')}
      <path d="M70 152 H88 M112 152 H130" ${st(dark(c, .4))}/>
      ${P('M88 112 L98 126 L82 127 Z', dark(c, .08), 3)}${P('M112 112 L102 126 L118 127 Z', dark(c, .08), 3)}`;
  } },
  cape: { h: 110, draw: (c, a) => `
    ${P('M80 112 Q54 120 34 186 Q46 194 60 188 Q62 146 76 126 Z', c)}${P('M120 112 Q146 120 166 186 Q154 194 140 188 Q138 146 124 126 Z', c)}
    <path d="M70 128 Q56 150 46 182 M130 128 Q144 150 154 182" ${st(dark(c, .35))}/>
    ${P('M76 110 Q100 124 124 110 L126 118 Q100 134 74 118 Z', c)}<path d="${star(100, 122, 9, 4.3)}" fill="${a}" ${ol(3)}/>` },
  dino: { h: 110, draw: (c, a) => {
    const spike = ([x, y]) => `<path d="M${x - 7} ${y + 3} L${x} ${y - 10} L${x + 7} ${y} Z" fill="${a}" ${ol(3)}/>`;
    return `${[[153, 150], [168, 145], [178, 136]].map(spike).join('')}
      ${P('M134 150 Q170 156 182 128 Q182 168 138 176 Z', c)}${sleeves(c)}
      ${P('M64 116 Q78 108 88 112 Q100 122 112 112 Q122 108 136 116 L140 160 Q142 172 136 176 L136 190 Q120 196 104 190 L102 172 H98 L96 190 Q80 196 64 190 L64 176 Q58 172 60 160 Z', c)}
      <ellipse cx="100" cy="146" rx="19" ry="20" fill="${light(c, .55)}"/><path d="M86 136 H114 M83 146 H117 M86 156 H114" ${st(dark(c, .3))}/>`;
  } },
  pjtop: { h: 110, draw: (c, a) => `${sleeves(c)}${P(TEE, c)}
    ${clip(TEE, [[82, 130], [116, 138], [90, 158], [126, 160], [106, 126]].map(([x, y]) => `<path d="${star(x, y, 4.5)}" fill="${a}"/>`).join(''))}${P(TEE, 'none')}
    <path d="M100 120 V170" ${st(dark(c, .35))}/>${[132, 146, 160].map(y => `<circle cx="104" cy="${y}" r="2.5" fill="#fff6e6" ${ol(1.5)}/>`).join('')}` },

  // ---- bottoms (legs anchor) ----
  shorts: { h: 120, draw: c => `${P('M64 150 Q100 144 136 150 L140 178 Q124 184 106 178 L100 166 L94 178 Q76 184 60 178 Z', c)}
    <path d="M64 157 Q100 151 136 157" ${st(dark(c, .4))}/><path d="M62 173 Q77 178 92 173 M108 173 Q123 178 138 173" ${st(dark(c, .4))}/>` },
  tutu: { h: 120, draw: (c, a) => {
    const frill = (x0, x1, y, n) => {
      const step = (x1 - x0) / n;
      let d = `M72 152 L${x0} ${y}`;
      for (let i = 0; i < n; i++) d += ` Q${x0 + step * (i + .5)} ${y + 9} ${x0 + step * (i + 1)} ${y}`;
      return d + ' L128 152 Z';
    };
    return `${P(frill(46, 154, 178, 7), dark(c, .1))}${P(frill(54, 146, 171, 6), light(c, .25))}
      ${[[70, 166], [92, 170], [112, 166], [132, 170], [82, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}
      ${P('M70 148 Q100 142 130 148 L130 156 Q100 150 70 156 Z', a, 3)}`;
  } },
  dungarees: { h: 120, draw: (c, a) => `
    ${line('M80 122 L72 108', c, 6)}${line('M120 122 L128 108', c, 6)}
    ${P('M64 150 H136 L140 186 Q122 192 106 186 L100 170 L94 186 Q78 192 60 186 Z', c)}
    ${P('M76 120 H124 L126 156 H74 Z', c)}<path d="M88 128 H112 V143 Q100 147 88 143 Z" ${st(dark(c, .4))}/>
    <path d="M63 180 Q78 185 93 180 M107 180 Q122 185 137 180" ${st(dark(c, .4))}/>
    <circle cx="80" cy="124" r="3.5" fill="${a}" ${ol(2)}/><circle cx="120" cy="124" r="3.5" fill="${a}" ${ol(2)}/>` },
  leggings: { h: 120, draw: (c, a) => {
    const d = 'M64 150 Q100 144 136 150 L137 186 Q122 191 108 186 L104 166 H96 L92 186 Q78 191 63 186 Z';
    return `${P(d, c)}${clip(d, [158, 167, 176, 185].map(y => `<path d="M60 ${y} H140" stroke="${a}" stroke-width="4.5"/>`).join(''))}${P(d, 'none')}`;
  } },
  skirt: { h: 120, draw: (c, a) => {
    const d = 'M68 150 Q100 144 132 150 L148 182 Q100 194 52 182 Z';
    const dots = [];
    for (let y = 158; y < 192; y += 11) for (let x = 56 + (y % 2) * 6; x < 148; x += 13) dots.push(`<circle cx="${x}" cy="${y}" r="3.4" fill="${a}"/>`);
    return `${P(d, c)}${clip(d, dots.join(''))}${P(d, 'none')}<path d="M69 156 Q100 150 131 156" ${st(dark(c, .4))}/>`;
  } },
  pjbottoms: { h: 120, draw: (c, a) => {
    const d = 'M64 150 Q100 144 136 150 L137 186 Q122 191 108 186 L104 166 H96 L92 186 Q78 191 63 186 Z';
    return `${P(d, c)}${clip(d, [[76, 160], [124, 164], [84, 178], [118, 180], [100, 154]].map(([x, y]) => `<path d="${star(x, y, 4.5)}" fill="${a}"/>`).join(''))}${P(d, 'none')}`;
  } },

  // ---- shoes (feet anchor) ----
  welly: { h: 52, draw: c => feet(x => `
    ${P(`M${x - 14} 171 H${x + 14} V182 Q${x + 21} 184 ${x + 20} 196 H${x - 20} Q${x - 21} 184 ${x - 14} 182 Z`, c)}
    ${P(`M${x - 14} 171 H${x + 14} V177 H${x - 14} Z`, dark(c, .12), 3)}<path d="M${x - 18} 191 H${x + 18}" ${st(dark(c, .4))}/>`) },
  frog: { h: 52, draw: c => feet(x => `
    <circle cx="${x - 7}" cy="171" r="5.5" fill="${c}" ${ol(3)}/><circle cx="${x + 7}" cy="171" r="5.5" fill="${c}" ${ol(3)}/>
    ${P(`M${x - 14} 174 H${x + 14} V182 Q${x + 21} 184 ${x + 20} 196 H${x - 20} Q${x - 21} 184 ${x - 14} 182 Z`, c)}
    <circle cx="${x - 7}" cy="170" r="2.6" fill="#fff"/><circle cx="${x + 7}" cy="170" r="2.6" fill="#fff"/>
    <circle cx="${x - 7}" cy="170.5" r="1.4" fill="${INK}"/><circle cx="${x + 7}" cy="170.5" r="1.4" fill="${INK}"/>
    <path d="M${x - 8} 187 Q${x} 192 ${x + 8} 187" fill="none" ${ol(2.5)}/>`) },
  trainers: { h: 52, draw: (c, a) => feet(x => `
    ${P(`M${x - 20} 186 H${x + 20} V193 Q${x} 199 ${x - 20} 193 Z`, a, 3.5)}
    ${P(`M${x - 19} 187 Q${x - 18} 174 ${x - 8} 174 H${x + 8} Q${x + 18} 174 ${x + 19} 187 Z`, c)}
    <path d="M${x - 6} 177 L${x + 6} 182 M${x + 6} 177 L${x - 6} 182" stroke="${a}" stroke-width="2.5" stroke-linecap="round"/>`) },
  ballet: { h: 52, draw: (c, a) => feet(x => `
    ${line(`M${x - 8} 180 L${x + 9} 166 M${x + 8} 180 L${x - 9} 166`, a, 3)}
    ${P(`M${x - 18} 186 Q${x - 17} 177 ${x - 8} 178 Q${x} 182 ${x + 8} 178 Q${x + 17} 177 ${x + 18} 186 V190 Q${x} 198 ${x - 18} 190 Z`, c)}
    <circle cx="${x}" cy="183" r="2.6" fill="${a}" ${ol(1.5)}/>`) },
  flippers: { h: 52, draw: c => [123, 77].map(x => `
    ${P(`M${x - 11} 180 Q${x - 28} 200 ${x - 22} 206 Q${x} 211 ${x + 22} 206 Q${x + 28} 200 ${x + 11} 180 Z`, c)}
    <path d="M${x - 8} 188 L${x - 13} 203 M${x} 188 V206 M${x + 8} 188 L${x + 13} 203" ${st(dark(c, .4))}/>
    ${P(`M${x - 13} 173 H${x + 13} V182 H${x - 13} Z`, dark(c, .2), 3)}`).join('') },

  // ---- fur tile: the teddy's own head in that colour ----
  bearhead: { vb: '36 26 128 98', draw: c => `
    <circle cx="64" cy="52" r="19" fill="${c}" ${ol()}/><circle cx="136" cy="52" r="19" fill="${c}" ${ol()}/>
    <circle cx="65" cy="54" r="10.5" fill="${light(c, .55)}"/><circle cx="135" cy="54" r="10.5" fill="${light(c, .55)}"/>
    <ellipse cx="100" cy="76" rx="44" ry="38" fill="${c}" ${ol()}/><ellipse cx="100" cy="93" rx="20" ry="14" fill="${light(c, .55)}"/>
    <ellipse cx="80" cy="72" rx="7.5" ry="9.5" fill="${INK}"/><ellipse cx="120" cy="72" rx="7.5" ry="9.5" fill="${INK}"/>
    <circle cx="82.6" cy="68" r="3" fill="#fff"/><circle cx="122.6" cy="68" r="3" fill="#fff"/>
    <ellipse cx="100" cy="86" rx="7.5" ry="5.5" fill="${INK}"/><path d="M90 97 Q100 108 110 97" fill="none" ${ol(3.5)}/>` },
};

export function art(item, slot) {
  if (item.img) return `<img src="${item.img}" alt="" draggable="false">`;
  const s = SHAPES[item.shape || slot.shape];
  let vb = s.vb;
  if (!vb) {
    const [ax, ay] = ANCHORS[item.anchor || slot.anchor], W = (item.w || slot.w) * 2;
    vb = `${ax * 2 - W / 2} ${ay * 2 - s.h / 2} ${W} ${s.h}`;
  }
  return `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#felt)">${s.draw(item.color, item.accent)}</g></svg>`;
}

// ---- the teddy ----
const eye = x => `<ellipse cx="${x}" cy="72" rx="7.5" ry="9.5" fill="${INK}"/><circle cx="${x + 2.6}" cy="68" r="3" fill="#fff"/><circle cx="${x - 2.4}" cy="76" r="1.4" fill="#fff"/>`;
const shut = up => [80, 120].map(x => `<path d="M${x - 8} ${up ? 75 : 71} Q${x} ${up ? 64 : 79} ${x + 8} ${up ? 75 : 71}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('');
const MOUTH = '#7a2e3a', TONGUE = '#ff8fa0';

export function teddySVG() {
  return `<svg class="body" viewBox="0 0 200 200" aria-hidden="true"><g filter="url(#felt-body)">
    <g class="ear ear-l"><circle cx="64" cy="52" r="19" class="f" ${ol()}/><circle cx="65" cy="54" r="10.5" class="l"/></g>
    <g class="ear ear-r"><circle cx="136" cy="52" r="19" class="f" ${ol()}/><circle cx="135" cy="54" r="10.5" class="l"/>
      <rect x="131" y="34" width="12" height="11" rx="2" transform="rotate(14 137 39)" fill="#e8505b" ${ol(2.5)}/>
      <path d="M134 37 l3 3 m0 -3 l-3 3 M138.5 40 l3 3 m0 -3 l-3 3" stroke="#fff6e6" stroke-width="1.4" stroke-linecap="round"/></g>
    <ellipse cx="80" cy="170" rx="15" ry="17" class="f" ${ol()}/><ellipse cx="120" cy="170" rx="15" ry="17" class="f" ${ol()}/>
    <ellipse cx="77" cy="186" rx="17" ry="10" class="f" ${ol()}/><ellipse cx="123" cy="186" rx="17" ry="10" class="f" ${ol()}/>
    <ellipse cx="77" cy="188" rx="9" ry="5.5" class="l"/><ellipse cx="123" cy="188" rx="9" ry="5.5" class="l"/>
    <ellipse cx="60" cy="134" rx="12" ry="24" transform="rotate(22 60 134)" class="f" ${ol()}/>
    <ellipse cx="140" cy="134" rx="12" ry="24" transform="rotate(-22 140 134)" class="f" ${ol()}/>
    <ellipse cx="100" cy="140" rx="37" ry="34" class="f" ${ol()}/>
    <ellipse cx="100" cy="146" rx="22" ry="20" class="l"/><ellipse cx="100" cy="146" rx="18" ry="16" class="sd" ${st('#000')}/>
    <ellipse cx="100" cy="76" rx="44" ry="38" class="f" ${ol()}/>
    <path d="M95 40 q4 -12 12 -6" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="100" cy="93" rx="20" ry="14" class="l"/><ellipse cx="100" cy="93" rx="16" ry="10.5" class="sd" ${st('#000')}/>
    <ellipse cx="66" cy="90" rx="9" ry="6" fill="#f08a7e" opacity=".7"/><ellipse cx="134" cy="90" rx="9" ry="6" fill="#f08a7e" opacity=".7"/>
    <ellipse cx="100" cy="86" rx="7.5" ry="5.5" fill="${INK}"/><ellipse cx="97.5" cy="84.3" rx="2.4" ry="1.3" fill="#fff" opacity=".6"/>
    <g class="face happy"><g class="eyes">${eye(80)}${eye(120)}</g>
      <path d="M89 97 Q100 111 111 97 Z" fill="${MOUTH}" ${ol(3)}/><ellipse cx="100" cy="103.5" rx="4.5" ry="2.6" fill="${TONGUE}"/></g>
    <g class="face giggle">${shut(true)}
      <path d="M86 96 Q100 116 114 96 Z" fill="${MOUTH}" ${ol(3)}/><ellipse cx="100" cy="105" rx="6" ry="3.4" fill="${TONGUE}"/></g>
    <g class="face surprised">
      ${[80, 120].map(x => `<circle cx="${x}" cy="71" r="9.5" fill="${INK}"/><circle cx="${x + 3}" cy="67.5" r="3.4" fill="#fff"/>`).join('')}
      <path d="M71 56 Q80 51 88 55 M112 55 Q120 51 129 56" fill="none" ${ol(3)}/>
      <ellipse cx="100" cy="101" rx="5.5" ry="7" fill="${MOUTH}" ${ol(3)}/></g>
    <g class="face yawn">${shut(false)}<ellipse cx="100" cy="102" rx="8" ry="10" fill="${MOUTH}" ${ol(3)}/><ellipse cx="100" cy="107" rx="5" ry="3" fill="${TONGUE}"/></g>
    <g class="face sleepy">${shut(false)}<path d="M93 99 Q100 104 107 99" fill="none" ${ol(3)}/></g>
  </g></svg>`;
}

export const rugSVG = () => `<svg class="rug" viewBox="0 0 200 200" aria-hidden="true"><g filter="url(#felt)">
  <ellipse cx="100" cy="193" rx="84" ry="11" fill="#f2b880" ${ol(4)}/><ellipse cx="100" cy="193" rx="74" ry="7" ${st('#c9844a', 2)}/></g></svg>`;

// One swoop of bunting, used as a repeating background so it tiles across any width at a fixed height.
export function buntingTile() {
  const colors = ['#e8505b', '#ffd36e', '#5aa0e6', '#6cc070', '#f48fb1'];
  const flags = [0.14, 0.32, 0.5, 0.68, 0.86].map((t, k) => {
    const x = 400 * t, y = 14 + 112 * t * (1 - t), c = colors[k];
    return `<path d="M${x - 19} ${y} L${x + 19} ${y} L${x} ${y + 42} Z" fill="${c}" ${ol(3.5)}/><path d="M${x - 11} ${y + 6} L${x + 11} ${y + 6} L${x} ${y + 31} Z" ${st(dark(c, .3), 1.6)}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 110">${feltFilter('g', [-5, -15, 110, 130])}
    <g filter="url(#g)">${flags}<path d="M0 14 Q200 70 400 14" fill="none" ${ol(3.5)}/></g></svg>`;
}
