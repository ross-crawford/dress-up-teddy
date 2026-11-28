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
    expect(await cards.count(), await tab.getAttribute('aria-label')).toBeGreaterThan(0);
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
