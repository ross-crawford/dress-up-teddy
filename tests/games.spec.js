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
