// Every game in the app. Add a game: put its page under app/games/<slug>/ and add one line here.
// The first game in each topic is the basic one; the rest build on it.
import { ANIMALS, Blob, Felt, ICONS, SHAPES, Shape, THINGS } from '@/components/felt';
import { TeddyBody } from '@/components/Guide';
import { FeelingFace } from '@/components/faces';
import { ALL_ANIMALS, Bowl, Brush, BubbleArt, Bucket, FOODS, HIDES, HOMES, OBJECTS, PuzzlePiece, SCENES, Xylophone } from '@/components/art';

export const APP_NAME = 'Robyn’s Games';

// page: the topic's felt page colour.
export const CATEGORIES = [
  { id: 'fun', name: 'Fun', icon: <Felt>{ICONS.balloon}</Felt>, page: '#f6a5c0' },
  { id: 'numbers', name: 'Numbers', icon: <Felt>{ICONS.numbers}</Felt>, page: '#ffd36e' },
  { id: 'colours', name: 'Colours', icon: <Felt>{ICONS.palette}</Felt>, page: '#c3b1e1' },
  { id: 'shapes', name: 'Shapes', icon: <Felt>{ICONS.shapes}</Felt>, page: '#9ccbf0' },
  { id: 'animals', name: 'Animals', icon: <Felt>{ANIMALS.cow}</Felt>, page: '#a8d98f' },
  { id: 'emotions', name: 'Feelings', icon: <FeelingFace feel="happy" tone="#e8b48a" />, page: '#ffc49b' },
];

type Game = { name: string; category: string; href: string; art: React.ReactNode };
const g = (category: string, slug: string, name: string, art: React.ReactNode): Game =>
  ({ category, name, art, href: slug === 'teddy' ? '/games/teddy/index.html' : `/games/${slug}` });

export const GAMES: Game[] = [
  g('fun', 'teddy', 'Dress-up teddy', <TeddyBody />),
  g('fun', 'bubbles', 'Bubble pop', <Felt><BubbleArt /><g transform="translate(26 26) scale(.48)">{THINGS.fish}</g></Felt>),
  g('fun', 'hide-seek', 'Hide and seek', <Felt><g transform="translate(14 0) scale(.6)">{ANIMALS.dog}</g>{HIDES.bush}</Felt>),
  g('fun', 'music', 'Copy the tune', <Felt><Xylophone /></Felt>),
  g('fun', 'jigsaw', 'Jigsaw', <Felt><PuzzlePiece /></Felt>),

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
  g('shapes', 'shape-hunt', 'Shape hunt', <Felt>{OBJECTS.pizza}</Felt>),
  g('shapes', 'odd-one-out', 'Odd one out', <Felt>
    {(['circle', 'circle', 'triangle', 'circle'] as const).map((n, i) => (
      <path key={i} d={SHAPES[n]} transform={`translate(${(i % 2) * 50 + 4} ${Math.floor(i / 2) * 50 + 4}) scale(.42)`} fill={n === 'triangle' ? '#f48fb1' : '#90caf9'} stroke="#4a2a1a" strokeWidth="10" strokeLinejoin="round" />
    ))}
  </Felt>),
  g('shapes', 'shape-sorter', 'Shape sorter', <Felt><rect x="8" y="30" width="84" height="60" rx="8" fill="#5aa0e6" stroke="#4a2a1a" strokeWidth="4.5" />
    <path d={SHAPES.circle} transform="translate(18 44) scale(.3)" fill="#3a2418" /><path d={SHAPES.triangle} transform="translate(52 44) scale(.3)" fill="#3a2418" />
    <path d={SHAPES.star} transform="translate(30 0) scale(.4)" fill="#ffd36e" stroke="#4a2a1a" strokeWidth="10" strokeLinejoin="round" /></Felt>),
  g('shapes', 'build', 'Build a picture', <Felt><path d={SHAPES.square} transform="translate(24 46) scale(.52 .46)" fill="#ffd36e" stroke="#4a2a1a" strokeWidth="9" />
    <path d={SHAPES.triangle} transform="translate(16 10) scale(.68 .4)" fill="#e53935" stroke="#4a2a1a" strokeWidth="9" strokeLinejoin="round" /></Felt>),

  g('animals', 'animals', 'Animal sounds', <Felt>{ANIMALS.pig}</Felt>),
  g('animals', 'who-said', 'Who said that?', <Felt>{ALL_ANIMALS.frog}</Felt>),
  g('animals', 'shadows', 'Animal shadows', <span className="shadow"><Felt>{ALL_ANIMALS.cat}</Felt></span>),
  g('animals', 'dinner', 'Dinner time', <Felt>{FOODS.bone}</Felt>),
  g('animals', 'homes', 'Animal homes', <Felt>{HOMES.barn}</Felt>),

  g('emotions', 'feelings', 'Meet the feelings', <FeelingFace feel="happy" />),
  g('emotions', 'find-feeling', 'Find the feeling', <FeelingFace feel="surprised" tone="#c98d5e" />),
  g('emotions', 'teddy-feels', 'How does teddy feel?', <Felt>{SCENES.storm}</Felt>),
  g('emotions', 'make-a-face', 'Make a face', <FeelingFace feel="sad" tone="#f5d6b8" />),
  g('emotions', 'breathe', 'Breathe with teddy', <Felt>{ICONS.balloon}</Felt>),
];

export const pageColour = (category: string) => CATEGORIES.find(c => c.id === category)!.page;
