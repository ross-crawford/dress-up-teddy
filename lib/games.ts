// Add a game: put its page under app/games/<slug>/ and add one line to GAMES.
export const CATEGORIES = [
  { id: 'fun', name: 'Fun', icon: '🎈' },
  { id: 'numbers', name: 'Numbers', icon: '🔢' },
  { id: 'colours', name: 'Colours', icon: '🎨' },
  { id: 'shapes', name: 'Shapes', icon: '🔺' },
  { id: 'animals', name: 'Animals', icon: '🐮' },
];

export const GAMES = [
  { name: 'Dress-up teddy', category: 'fun', icon: '🧸', href: '/games/teddy/index.html' },
  { name: 'Counting', category: 'numbers', icon: '🍎', href: '/games/counting' },
  { name: 'Colours', category: 'colours', icon: '🖍️', href: '/games/colours' },
  { name: 'Shapes', category: 'shapes', icon: '⭐', href: '/games/shapes' },
  { name: 'Animal sounds', category: 'animals', icon: '🐷', href: '/games/animals' },
];
