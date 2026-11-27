// Everything dressable lives here. Add an item = one line here (+ optionally an image in img/).
// Add a voice clip = put audio/<name>.mp3 in place and list <name> in CLIPS.
// A clip named like a built-in sound (pop, off, giggle, splash, yawn, snore) replaces that synth sound.

// Anchor points in % of the teddy's square box [x, y]. Items centre on their anchor.
export const ANCHORS = {
  head: [50, 17], face: [50, 36], neck: [50, 56],
  torso: [50, 70], legs: [50, 85], feet: [50, 93],
};

// Array order = layer order (later draws on top). `shape` = default art from art.js when an item names none.
// `w` = width in % of teddy. `voice` = sound played when an item from this slot goes on.
// `name` = hover tooltip (mouse only; never shown on touch screens).
export const SLOTS = [
  { id: 'fur',       name: 'Fur colour',  anchor: null,    shape: 'bearhead',   voice: 'fur' }, // recolours the body, not a layer
  { id: 'bottoms',   name: 'Bottoms',     anchor: 'legs',  shape: 'shorts',     w: 70, voice: 'bottoms-on' },
  { id: 'top',       name: 'Tops',        anchor: 'torso', shape: 'jumper',     w: 90, voice: 'top-on' },
  { id: 'shoes',     name: 'Shoes',       anchor: 'feet',  shape: 'welly',      w: 70, voice: 'shoes-on' },
  { id: 'hat',       name: 'Hats',        anchor: 'head',  shape: 'crown',      w: 64, voice: 'hat-on' },
  { id: 'accessory', name: 'Accessories', anchor: 'face',  shape: 'sunglasses', w: 60, voice: 'accessory-on' },
];

// Category bar order, left to right. Each button shows the first item of its category.
export const BAR = ['hat', 'top', 'bottoms', 'shoes', 'accessory', 'fur'];

// Per item: id, slot, color. Optional: shape (from art.js), accent (second colour), img, anchor, w, dx, dy (% offsets), voice, hidden,
// name (tooltip; defaults to the id, e.g. 'party-hat' → 'Party hat'),
// covers (other slots this item also fills, e.g. a onesie covers bottoms: wearing one takes the other off).
export const ITEMS = [
  { id: 'crown',      slot: 'hat', shape: 'crown',     color: '#ffc93c' },
  { id: 'party-hat',  slot: 'hat', shape: 'party',     color: '#9b7be0', accent: '#ffd36e' },
  { id: 'bobble-hat', slot: 'hat', shape: 'bobble',    color: '#e8505b', accent: '#fff6e6' },
  { id: 'sun-hat',    slot: 'hat', shape: 'sunhat',    color: '#f4cf7a', accent: '#5aa0e6' },
  { id: 'rain-hat',   slot: 'hat', shape: 'souwester', color: '#ffd23f' },
  { id: 'chef-hat',   slot: 'hat', shape: 'chef',      color: '#fffaf2', name: "Chef's hat" },

  { id: 'stripy-jumper', slot: 'top', shape: 'jumper',  color: '#e8505b', accent: '#fff6e6' },
  { id: 'rain-mac',      slot: 'top', shape: 'mac',     color: '#ffd23f' },
  { id: 'hero-cape',     slot: 'top', shape: 'cape',    color: '#e8505b', accent: '#ffd36e' },
  { id: 'dino-onesie',   slot: 'top', shape: 'dino',    color: '#6cc070', accent: '#ff9f43', covers: ['bottoms'] },
  { id: 'star-tee',      slot: 'top', shape: 'startee', color: '#5aa0e6', accent: '#ffd36e' },

  { id: 'blue-shorts',     slot: 'bottoms', shape: 'shorts',    color: '#5aa0e6' },
  { id: 'tutu',            slot: 'bottoms', shape: 'tutu',      color: '#f48fb1', accent: '#9b7be0' },
  { id: 'dungarees',       slot: 'bottoms', shape: 'dungarees', color: '#e8505b', accent: '#ffd36e' },
  { id: 'stripy-leggings', slot: 'bottoms', shape: 'leggings',  color: '#9b7be0', accent: '#fff6e6' },
  { id: 'spotty-skirt',    slot: 'bottoms', shape: 'skirt',     color: '#6cc070', accent: '#fff6e6' },

  { id: 'yellow-wellies', slot: 'shoes', shape: 'welly',    color: '#ffd23f' },
  { id: 'frog-wellies',   slot: 'shoes', shape: 'frog',     color: '#6cc070' },
  { id: 'trainers',       slot: 'shoes', shape: 'trainers', color: '#e8505b', accent: '#fff6e6' },
  { id: 'ballet-shoes',   slot: 'shoes', shape: 'ballet',   color: '#f48fb1', accent: '#e8505b' },
  { id: 'flippers',       slot: 'shoes', shape: 'flippers', color: '#5aa0e6' },

  { id: 'sunglasses',   slot: 'accessory', shape: 'sunglasses',  color: '#e8505b' },
  { id: 'star-glasses', slot: 'accessory', shape: 'starglasses', color: '#f48fb1' },
  { id: 'round-specs',  slot: 'accessory', shape: 'specs',       color: '#5aa0e6' },
  { id: 'scarf',        slot: 'accessory', shape: 'scarf',       color: '#5aa0e6', accent: '#ffd36e', anchor: 'neck' },
  { id: 'bow-tie',      slot: 'accessory', shape: 'bowtie',      color: '#e8505b', accent: '#fff6e6', anchor: 'neck' },
  { id: 'hair-bow',     slot: 'accessory', shape: 'hairbow',     color: '#f48fb1', anchor: 'head' },

  { id: 'fur-honey', slot: 'fur', color: '#e0a050', name: 'Honey teddy' }, // first fur = default
  { id: 'fur-brown', slot: 'fur', color: '#9a5b33', name: 'Brown teddy' },
  { id: 'fur-white', slot: 'fur', color: '#f5f0ea', name: 'White teddy' },
  { id: 'fur-pink',  slot: 'fur', color: '#f6a9c4', name: 'Pink teddy' },
  { id: 'fur-blue',  slot: 'fur', color: '#8fc0ef', name: 'Blue teddy' },

  // Bedtime only (hidden from the strips).
  { id: 'pj-top',     slot: 'top',     shape: 'pjtop',    color: '#b39ddb', accent: '#fff3b0', hidden: true },
  { id: 'pj-bottoms', slot: 'bottoms', shape: 'pjbottoms', color: '#b39ddb', accent: '#fff3b0', hidden: true },
  { id: 'nightcap',   slot: 'hat',     shape: 'nightcap', color: '#7e6bc9', accent: '#fff3b0', hidden: true },
];

export const PYJAMAS = { top: 'pj-top', bottoms: 'pj-bottoms', hat: 'nightcap' };

// Recorded clips that exist in audio/<name>.mp3. Unlisted names fall back to a synth sound.
export const CLIPS = []; // e.g. ['hat-on', 'giggle']
