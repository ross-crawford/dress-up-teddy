// What each animal says, eats and where it lives — shared by the animal games.
export const SAYS: Record<string, string> = {
  cow: 'Moo', pig: 'Oink oink', dog: 'Woof woof', cat: 'Meow', duck: 'Quack quack', sheep: 'Baa',
  frog: 'Ribbit', bird: 'Tweet tweet', owl: 'Twit twoo', mouse: 'Squeak squeak',
};

export const EATS: Record<string, { food: string; line: string }> = {
  cow: { food: 'grass', line: 'Munch munch! Cows eat grass.' },
  dog: { food: 'bone', line: 'Crunch! Dogs love bones.' },
  rabbit: { food: 'carrot', line: 'Crunch crunch! Rabbits love carrots.' },
  mouse: { food: 'cheese', line: 'Nibble nibble! Mice love cheese.' },
  cat: { food: 'fish', line: 'Yum! Cats love fish.' },
  pig: { food: 'apple', line: 'Chomp! Pigs love apples.' },
};

export const LIVES: Record<string, { home: string; where: string }> = {
  fish: { home: 'pond', where: 'in the pond' }, duck: { home: 'pond', where: 'on the pond' }, frog: { home: 'pond', where: 'in the pond' },
  cow: { home: 'farm', where: 'on the farm' }, pig: { home: 'farm', where: 'on the farm' }, sheep: { home: 'farm', where: 'on the farm' },
  bird: { home: 'tree', where: 'in the tree' }, owl: { home: 'tree', where: 'in the tree' },
};
