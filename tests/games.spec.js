const { test, expect } = require('@playwright/test');
const { login, captureSpeech } = require('./helpers');

test('every game in the hub opens without errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(`${page.url()}: ${e.message}`));
  await login(page);
  const hrefs = [];
  for (const tab of await page.locator('.tabs button').all()) {
    await tab.click();
    const cards = page.locator('.page a.card');
    expect(await cards.count(), await tab.getAttribute('aria-label')).toBe(5);
    hrefs.push(...await cards.evaluateAll(as => as.map(a => a.getAttribute('href'))));
  }
  for (const href of hrefs) {
    await page.goto(href);
    await expect(page.locator('button:visible').first(), href).toBeVisible();
    await page.waitForTimeout(300);
  }
  expect(errors).toEqual([]);
});

test('how many: pick the number that matches the group', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/how-many');
  for (let round = 0; round < 3; round++) {
    await expect.poll(last).toMatch(/^How many/);
    const n = await page.locator('.hint .tray .art').count();
    await page.getByRole('button', { name: String(n), exact: true }).click();
    expect(await last()).toMatch(new RegExp(`^Yes! ${n} `));
    await expect.poll(last, { timeout: 4000 }).toMatch(/^How many/);
  }
});

test('big and small: alternates biggest and smallest', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/big-small');
  for (const want of ['biggest', 'smallest', 'biggest']) {
    await expect.poll(last).toMatch(new RegExp(`^Find the ${want} (\\w+)$`));
    const thing = (await last()).split(' ').pop();
    await page.getByRole('button', { name: `${want === 'biggest' ? 'big' : 'small'} ${thing}`, exact: true }).click();
    expect(await last()).toBe(`Yes! That's the ${want}!`);
  }
});

test('feed teddy: too many, too few, then just right', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/feed-teddy');
  await expect.poll(last).toMatch(/^Teddy wants (\d)/);
  const n = Number((await last()).match(/^Teddy wants (\d)/)[1]);
  const food = page.locator('.food-item:not(.gone)');
  const teddy = page.getByRole('button', { name: 'Teddy: say it again' });

  for (let i = 0; i < n + 1; i++) await food.first().click();
  await teddy.click();
  expect(await last()).toContain('Too many!');

  await page.locator('.on-plate button').first().click(); // take one back → exactly n
  if (n > 1) {
    await page.locator('.on-plate button').first().click(); // one short
    await teddy.click();
    expect(await last()).toContain('One more!');
    await food.first().click();
  }
  await teddy.click();
  expect(await last()).toMatch(/^Yum yum!/);
});

test('rocket: numbers in order, wrong ones wobble', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/rocket');
  await expect.poll(last).toContain('Find 1');
  await page.getByRole('button', { name: '3', exact: true }).click();
  expect(await last()).toBe('Find 1');
  for (const n of [1, 2, 3, 4, 5]) await page.getByRole('button', { name: String(n), exact: true }).click();
  expect(await last()).toBe('5! Blast off!');
  await expect.poll(last, { timeout: 5000 }).toBe('Countdown! Find 5.');
});

// Mirrors COLOURED in components/art.tsx, so tests can tell which things are which colour.
const COLOUR_OF = {
  apple: 'red', ball: 'red', duck: 'yellow', banana: 'yellow', star: 'yellow', sun: 'yellow', car: 'blue', present: 'blue',
  frog: 'green', leaf: 'green', block: 'green', fish: 'orange', carrot: 'orange', grapes: 'purple', flower: 'pink', pig: 'pink',
  'party hat': 'pink',
};

test('colour hunt: find both things of the colour', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/colour-hunt');
  for (let round = 0; round < 2; round++) {
    await expect.poll(last).toMatch(/^Find the (\w+) things/);
    const want = (await last()).match(/^Find the (\w+) things/)[1];
    const names = await page.locator('.choices button').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label')));
    const wrong = names.find(n => COLOUR_OF[n] !== want), right = names.filter(n => COLOUR_OF[n] === want);
    expect(right).toHaveLength(2);
    await page.getByRole('button', { name: wrong, exact: true }).click();
    expect(await last()).toMatch(/^Find the/);
    await page.getByRole('button', { name: right[0], exact: true }).click();
    expect(await last()).toContain('Find one more');
    await page.getByRole('button', { name: right[1], exact: true }).click();
    expect(await last()).toBe(`Well done! You found both ${want} things!`);
  }
});

test('colour sorting: drag into the matching bucket, or tap then tap', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/sort');
  const pieces = page.locator('.sort-items .piece');
  await expect(pieces).toHaveCount(6);
  const buckets = await page.locator('.bucket').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label').split(' ')[0]));

  // A wrong drop slides back.
  let name = await pieces.first().getAttribute('aria-label');
  const wrongBucket = buckets.find(c => c !== COLOUR_OF[name]);
  await pieces.first().dragTo(page.getByRole('button', { name: `${wrongBucket} bucket` }));
  expect(await last()).toContain(`Find the ${COLOUR_OF[name]} bucket`);
  await expect(pieces).toHaveCount(6);

  for (let i = 0; i < 6; i++) {
    name = await pieces.first().getAttribute('aria-label');
    const bucket = page.getByRole('button', { name: `${COLOUR_OF[name]} bucket` });
    if (i % 2) { await pieces.first().dragTo(bucket); } else { await pieces.first().click(); await bucket.click(); }
    await expect(pieces).toHaveCount(5 - i);
  }
  expect(await last()).toBe('All sorted! Well done!');
});

test('mixing paint: red and yellow make orange', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/mix');
  await page.getByRole('button', { name: 'red paint' }).click();
  await page.getByRole('button', { name: 'yellow paint' }).click();
  expect(await last()).toBe('red and yellow make orange!');
  await expect(page.getByLabel('orange', { exact: true })).toBeVisible();
});

test('painting: pick a colour, tap a part', async ({ page }) => {
  await login(page);
  await page.goto('/games/paint');
  await page.getByRole('button', { name: 'blue', exact: true }).click();
  await page.getByRole('button', { name: 'walls' }).dispatchEvent('click'); // the door sits on the walls' centre point
  await expect(page.getByRole('button', { name: 'walls' })).toHaveAttribute('fill', '#1e88e5');
  await page.getByRole('button', { name: 'New picture' }).click();
  await expect(page.getByRole('button', { name: 'middle' })).toHaveAttribute('fill', '#fff6e6');
});

const SHAPE_OF = { ball: 'circle', sun: 'circle', clock: 'circle', present: 'square', window: 'square', block: 'square', 'party hat': 'triangle', pizza: 'triangle', tent: 'triangle' };

test('shape hunt: find both things of the shape', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/shape-hunt');
  await expect.poll(last).toMatch(/^Find two (\w+)s!$/);
  const want = (await last()).match(/^Find two (\w+)s!$/)[1];
  const names = await page.locator('.choices button').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label')));
  const right = names.filter(n => SHAPE_OF[n] === want);
  expect(right).toHaveLength(2);
  for (const n of right) await page.getByRole('button', { name: n, exact: true }).click();
  expect(await last()).toBe(`Well done! You found two ${want}s!`);
});

test('odd one out: the different shape', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/odd-one-out');
  await expect.poll(last).toBe('Which one is different?');
  const names = await page.locator('.choices button').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label')));
  const odd = names.find(n => names.filter(m => m === n).length === 1);
  const same = names.find(n => n !== odd);
  await page.locator(`.choices button[aria-label="${same}"]`).first().click();
  expect(await last()).toBe('Which one is different?');
  await page.locator(`.choices button[aria-label="${odd}"]`).click();
  expect(await last()).toMatch(/^Yes! That one is a/);
});

test('shape sorter: shapes only fit their own hole', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/shape-sorter');
  const pieces = page.locator('.sort-items .piece');
  await expect(pieces).toHaveCount(3);
  const first = await pieces.first().getAttribute('aria-label');
  const other = (await page.locator('.hole').evaluateAll(hs => hs.map(h => h.getAttribute('aria-label').split(' ')[0]))).find(n => n !== first);
  await pieces.first().dragTo(page.getByRole('button', { name: `${other} hole` }));
  expect(await last()).toContain(`Find the ${first} hole`);
  for (let i = 0; i < 3; i++) {
    const n = await pieces.first().getAttribute('aria-label');
    await pieces.first().dragTo(page.getByRole('button', { name: `${n} hole` }));
    await expect(pieces).toHaveCount(2 - i);
  }
  expect(await last()).toBe('All in! Well done!');
});

test('build a picture: piece by piece', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/build');
  await expect.poll(last).toMatch(/^Let's build a house!/);
  for (let i = 0; i < 3; i++) {
    const want = (await last()).match(/Find the (\w+)!$/)[1];
    await page.getByRole('button', { name: want, exact: true }).click();
  }
  expect(await last()).toBe('You built a house!');
  await expect.poll(last, { timeout: 5000 }).toMatch(/^Let's build an ice cream!/);
});

test('animal games: who said, shadows, dinner, homes', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  const SAYS = { moo: 'cow', 'oink oink': 'pig', 'woof woof': 'dog', meow: 'cat', 'quack quack': 'duck', baa: 'sheep', ribbit: 'frog', 'tweet tweet': 'bird', 'twit twoo': 'owl', 'squeak squeak': 'mouse' };
  await page.goto('/games/who-said');
  await expect.poll(last).toMatch(/Who says (.+)\?$/);
  const who = SAYS[(await last()).match(/Who says (.+)\?$/)[1]];
  await page.getByRole('button', { name: who, exact: true }).click();
  expect(await last()).toMatch(new RegExp(`^Yes! The ${who} says`));

  const EATS = { cow: 'grass', dog: 'bone', rabbit: 'carrot', mouse: 'cheese', cat: 'fish', pig: 'apple' };
  await page.goto('/games/dinner');
  await expect.poll(last).toMatch(/^What does the (\w+) eat\?$/);
  const eater = (await last()).match(/^What does the (\w+) eat\?$/)[1];
  await page.getByRole('button', { name: EATS[eater], exact: true }).click();
  expect(await last()).toMatch(/love|eat/);

  const LIVES = { fish: 'pond', duck: 'pond', frog: 'pond', cow: 'farm', pig: 'farm', sheep: 'farm', bird: 'tree', owl: 'tree' };
  await page.goto('/games/homes');
  await expect.poll(last).toMatch(/^Where does the (\w+) live\?$/);
  const liver = (await last()).match(/^Where does the (\w+) live\?$/)[1];
  await page.getByRole('button', { name: LIVES[liver], exact: true }).click();
  expect(await last()).toMatch(new RegExp(`^Yes! The ${liver} lives`));

  await page.goto('/games/shadows');
  await expect.poll(last).toBe('Whose shadow is this?');
  await expect(page.locator('.hint .shadow')).toBeVisible();
});

test('feelings: meet, find, how does teddy feel, make a face', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);

  await page.goto('/games/feelings');
  await page.getByRole('button', { name: 'sad', exact: true }).click();
  expect(await last()).toMatch(/^Sad\. When I’m sad/);

  await page.goto('/games/find-feeling');
  await expect.poll(last).toMatch(/^Find the (\w+) face$/);
  const want = (await last()).match(/^Find the (\w+) face$/)[1];
  await page.getByRole('button', { name: want, exact: true }).click();
  expect(await last()).toBe(`Yes! That face is ${want}.`);

  const STORY = { 'ice cream': 'sad', present: 'happy', thunderstorm: 'scared', tower: 'angry', balloon: 'surprised', bedtime: 'sleepy' };
  await page.goto('/games/teddy-feels');
  await expect.poll(last).toContain('How does teddy feel?');
  const story = await last();
  const feel = Object.entries(STORY).find(([k]) => story.includes(k))[1];
  await page.getByRole('button', { name: feel, exact: true }).click();
  expect(await last()).toMatch(new RegExp(`^Yes, teddy feels ${feel}`));

  const PARTS = { happy: ['gentle eyebrows', 'smiley mouth'], sad: ['worried eyebrows', 'sad mouth'], angry: ['cross eyebrows', 'cross mouth'], surprised: ['raised eyebrows', 'oh mouth'] };
  await page.goto('/games/make-a-face');
  await expect.poll(last).toMatch(/^Let's make an? (\w+) face!/);
  const target = (await last()).match(/^Let's make an? (\w+) face!/)[1];
  const wrongBrows = (await page.locator('.choices button').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label')))).find(n => n !== PARTS[target][0]);
  await page.getByRole('button', { name: wrongBrows }).click();
  expect(await last()).toMatch(/^Hmm, not that one/);
  await page.getByRole('button', { name: PARTS[target][0] }).click();
  expect(await last()).toBe('Now pick the mouth.');
  await page.getByRole('button', { name: PARTS[target][1] }).click();
  expect(await last()).toMatch(new RegExp(`^That's an? ${target} face!$`));
});

test('breathe: a short hold asks for more, a full hold counts a breath', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/breathe');
  const balloon = page.getByRole('button', { name: 'Balloon: hold to breathe in' });
  await balloon.hover();
  await page.mouse.down();
  expect(await last()).toBe('Breathe in… slowly…');
  await page.mouse.up();
  expect(await last()).toContain('Keep holding');
  await page.waitForTimeout(400);
  await page.mouse.down();
  await page.waitForTimeout(3600);
  await page.mouse.up();
  expect(await last()).toBe('And breathe out… slowly…');
  await expect(page.getByLabel('1 of 3 breaths')).toBeVisible();
});

test('bubbles pop on a touch', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/bubbles');
  const bubble = page.locator('.bubble').first();
  await expect(bubble).toBeAttached();
  const before = await page.locator('.bubble').count();
  await bubble.dispatchEvent('pointerdown'); // bubbles never stop moving, so skip Playwright's "wait until still"
  await expect.poll(() => page.locator('.burst').count()).toBeGreaterThan(0);
  expect(await page.locator('.bubble').count()).toBeLessThanOrEqual(before);
  expect(await last()).toBeTruthy();
});

test('copy the tune: wrong note replays, right notes win', async ({ page }) => {
  const last = await captureSpeech(page);
  await page.addInitScript(() => {
    // Record which bars light up, to learn teddy's tune.
    window.tune = [];
    new MutationObserver(ms => ms.forEach(m => {
      if (m.target.classList?.contains('lit')) window.tune.push(m.target.getAttribute('aria-label'));
    })).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] });
  });
  await login(page);
  await page.goto('/games/music');
  await expect.poll(last, { timeout: 8000 }).toBe('Your turn!');
  const tune = await page.evaluate(() => window.tune);
  expect(tune).toHaveLength(2);
  const wrong = ['red note', 'orange note', 'yellow note', 'green note', 'blue note'].find(n => n !== tune[0]);
  await page.getByRole('button', { name: wrong }).dispatchEvent('pointerdown');
  expect(await last()).toBe('Oops! Listen again.');
  await expect.poll(last, { timeout: 8000 }).toBe('Your turn!');
  for (const n of tune) await page.getByRole('button', { name: n }).dispatchEvent('pointerdown');
  await expect.poll(last, { timeout: 3000 }).toBe('You did it! Lovely music!');
});

test('hide and seek: keep looking until puppy is found', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/hide-seek');
  const spots = page.locator('.spot');
  await expect(spots).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await spots.nth(i).click();
    if ((await last()).startsWith('Peekaboo')) break;
    expect(await last()).toMatch(/^Not behind the/);
  }
  expect(await last()).toBe('Peekaboo! You found puppy!');
});

test('jigsaw: pieces only fit their own spot', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/jigsaw');
  const pieces = page.locator('.pieces .piece');
  await expect(pieces).toHaveCount(4);
  const first = (await pieces.first().getAttribute('aria-label')).replace(' piece', '');
  const other = ['top left', 'top right', 'bottom left', 'bottom right'].find(c => c !== first);
  await pieces.first().dragTo(page.getByRole('button', { name: `${other} spot` }));
  expect(await last()).toBe('Not there. Look at the picture.');
  for (let i = 0; i < 4; i++) {
    const c = (await pieces.first().getAttribute('aria-label')).replace(' piece', '');
    await pieces.first().dragTo(page.getByRole('button', { name: `${c} spot` }));
    await expect(pieces).toHaveCount(3 - i);
  }
  expect(await last()).toMatch(/^You made an? \w+!$/);
});
