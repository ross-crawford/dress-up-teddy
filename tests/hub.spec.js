const { test, expect } = require('@playwright/test');
const { login, captureSpeech } = require('./helpers');

test('everything is locked until the passcode is entered', async ({ page, request }) => {
  for (const url of ['/', '/games/counting', '/games/teddy/index.html', '/games/teddy/app.js']) {
    const r = await request.get(url, { maxRedirects: 0 });
    expect(r.status(), url).toBe(307);
    expect(r.headers().location).toContain('/unlock');
  }
  expect(await page.content()).not.toContain('1234');

  await page.goto('/games/colours');
  await expect(page).toHaveURL(/\/unlock$/);
  for (const d of '9999') await page.getByRole('button', { name: d, exact: true }).click();
  await expect(page.getByLabel('0 of 4 digits entered')).toBeVisible();
  await expect(page).toHaveURL(/\/unlock$/);

  for (const d of '1234') await page.getByRole('button', { name: d, exact: true }).click();
  await page.waitForURL('/');
  const cookie = (await page.context().cookies()).find(c => c.name === 'unlocked');
  expect(cookie.httpOnly).toBe(true);
  expect(cookie.expires).toBe(-1); // session cookie
});

test('hub opens every game, and home needs a 2s hold', async ({ page }) => {
  await login(page);
  for (const [tab, game, url] of [
    ['Fun', 'Dress-up teddy', /teddy\/index\.html$/], ['Numbers', 'Counting', /counting$/],
    ['Colours', 'Find the colour', /colours$/], ['Shapes', 'Find the shape', /shapes$/], ['Animals', 'Animal sounds', /animals$/],
  ]) {
    await page.getByRole('button', { name: tab }).click();
    await page.getByRole('link', { name: game }).click();
    await expect(page).toHaveURL(url);
    const home = page.getByRole('button', { name: 'Home (press and hold)' });
    await home.click(); // a quick tap does nothing, and the ring empties again
    await expect(page).toHaveURL(url);
    await expect(home).toHaveCSS('--p', '0');
    await home.hover();
    await page.mouse.down();
    await page.waitForURL('/', { timeout: 4000 });
    await page.mouse.up();
  }
});

test('colours and shapes: wrong taps repeat the prompt, right taps move on', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  for (const [game, re] of [['colours', /^Find (\w+)$/], ['shapes', /^Find the (\w+)$/]]) {
    await page.goto(`/games/${game}`);
    for (let round = 0; round < 3; round++) {
      await expect.poll(last).toMatch(re);
      const prompt = await last(), target = prompt.match(re)[1];
      const choices = page.locator('.choices button');
      await expect(choices).toHaveCount(3);
      await page.locator(`.choices button:not([aria-label="${target}"])`).first().click();
      expect(await last()).toBe(prompt);
      await page.getByRole('button', { name: target, exact: true }).click();
      expect(await last()).toBe(`Yes! ${target}!`);
      await expect.poll(last, { timeout: 3000 }).not.toBe(`Yes! ${target}!`);
    }
  }
});

test('counting: each tap says the next number, the last says the total', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/counting');
  for (let round = 0; round < 3; round++) {
    const things = page.locator('.choices button:not(.done)');
    await expect(things.first()).toBeVisible();
    const n = await things.count();
    for (let i = 1; i <= n; i++) {
      await things.first().click();
      if (i < n) expect(await last()).toBe(String(i));
    }
    expect(await last()).toMatch(new RegExp(`^${n}! ${n} \\w+!$`));
    await expect(page.locator('.choices button.done')).toHaveCount(0, { timeout: 4000 });
  }
});

test('animals: tapping says the sound', async ({ page }) => {
  const last = await captureSpeech(page);
  await login(page);
  await page.goto('/games/animals');
  await page.getByRole('button', { name: 'cow' }).click();
  expect(await last()).toBe('Moo! The cow says moo.');
});
