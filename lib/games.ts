// Add a game: put its page under app/games/<slug>/ and add one line to GAMES.
// icon names are keys of ICONS in components/felt.tsx; page is the topic's felt page colour.
export const CATEGORIES = [
  { id: 'fun', name: 'Fun', icon: 'balloon', page: '#f6a5c0' },
  { id: 'numbers', name: 'Numbers', icon: 'numbers', page: '#ffd36e' },
  { id: 'colours', name: 'Colours', icon: 'palette', page: '#c3b1e1' },
  { id: 'shapes', name: 'Shapes', icon: 'shapes', page: '#9ccbf0' },
  { id: 'animals', name: 'Animals', icon: 'cow', page: '#a8d98f' },
];

export const GAMES = [
  { name: 'Dress-up teddy', category: 'fun', icon: 'teddy', href: '/games/teddy/index.html' },
  { name: 'Counting', category: 'numbers', icon: 'apple', href: '/games/counting' },
  { name: 'Colours', category: 'colours', icon: 'palette', href: '/games/colours' },
  { name: 'Shapes', category: 'shapes', icon: 'star', href: '/games/shapes' },
  { name: 'Animal sounds', category: 'animals', icon: 'pig', href: '/games/animals' },
];

export const pageColour = (category: string) => CATEGORIES.find(c => c.id === category)!.page;
