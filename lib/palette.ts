// The named colours the colour games teach. Bright and clearly distinct, so a 2-year-old isn't asked to split hairs.
export const COLOURS = {
  red: '#e53935', blue: '#1e88e5', yellow: '#fdd835', green: '#43a047', orange: '#fb8c00', purple: '#8e24aa', pink: '#f06292',
} as const;
export type ColourName = keyof typeof COLOURS;
export const COLOUR_NAMES = Object.keys(COLOURS) as ColourName[];
