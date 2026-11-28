// Every game in the app. Add a game: put its page under app/games/<slug>/ and add one line here.
// The first game in each topic is the basic one; the rest build on it.
import { ANIMALS, Blob, Felt, ICONS, Shape, THINGS } from '@/components/felt';
import { TeddyBody } from '@/components/Guide';
import { Bowl, Brush, Bucket, OBJECTS } from '@/components/art';

export const APP_NAME = 'Robyn’s Games';

// page: the topic's felt page colour.
export const CATEGORIES = [
  { id: 'fun', name: 'Fun', icon: ICONS.balloon, page: '#f6a5c0' },
  { id: 'numbers', name: 'Numbers', icon: ICONS.numbers, page: '#ffd36e' },
  { id: 'colours', name: 'Colours', icon: ICONS.palette, page: '#c3b1e1' },
  { id: 'shapes', name: 'Shapes', icon: ICONS.shapes, page: '#9ccbf0' },
  { id: 'animals', name: 'Animals', icon: ANIMALS.cow, page: '#a8d98f' },
];

type Game = { name: string; category: string; href: string; art: React.ReactNode };
const g = (category: string, slug: string, name: string, art: React.ReactNode): Game =>
  ({ category, name, art, href: slug === 'teddy' ? '/games/teddy/index.html' : `/games/${slug}` });

export const GAMES: Game[] = [
  g('fun', 'teddy', 'Dress-up teddy', <TeddyBody />),

  g('numbers', 'counting', 'Counting', <Felt>{THINGS.apple}</Felt>),
  g('numbers', 'how-many', 'How many?', <Felt>{ICONS.numbers}</Felt>),
  g('numbers', 'feed-teddy', 'Feed teddy', <Felt box="2 6 96 96">{ICONS.plate}<g transform="translate(22 14) scale(.56)">{THINGS.banana}</g></Felt>),
  g('numbers', 'big-small', 'Big and small', <Felt><g transform="translate(-4 22) scale(.66)">{THINGS.apple}</g><g transform="translate(60 52) scale(.38)">{THINGS.apple}</g></Felt>),
  g('numbers', 'rocket', 'Rocket launch', <Felt>{ICONS.rocket}</Felt>),

  g('colours', 'colours', 'Find the colour', <Blob color="#e53935" />),
  g('colours', 'colour-hunt', 'Colour hunt', <Felt>{OBJECTS.flower}</Felt>),
  g('colours', 'mix', 'Mixing paint', <Felt><Bowl color="#fb8c00" /></Felt>),
  g('colours', 'sort', 'Colour sorting', <Felt><Bucket color="#1e88e5" /></Felt>),
  g('colours', 'paint', 'Painting', <Felt><Brush /></Felt>),

  g('shapes', 'shapes', 'Find the shape', <Shape name="star" />),

  g('animals', 'animals', 'Animal sounds', <Felt>{ANIMALS.pig}</Felt>),
];

export const pageColour = (category: string) => CATEGORIES.find(c => c.id === category)!.page;
