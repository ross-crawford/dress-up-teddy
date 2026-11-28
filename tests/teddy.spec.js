const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test('dress, surprise, bath, bedtime', async ({ page }) => {
  await login(page);
  await page.clock.install();
  await page.goto('/games/teddy/index.html');
  // Wait past the 300ms tap debounce between taps.
  const tap = async sel => { await page.locator(sel).click(); await page.waitForTimeout(350); };
  const layer = slot => page.locator(`#teddy [data-slot="${slot}"]`);

  await tap('#teddy');

  for (const slot of ['hat', 'top', 'bottoms', 'shoes', 'accessory']) {
    await tap(`#bar [data-id="${slot}"]`);
    await tap('#strip button >> nth=1');
    await expect(layer(slot)).toBeVisible();
  }

  // Tapping the open category again closes its items, and the outfit stays on.
  await tap('#bar [data-id="accessory"]');
  await expect(page.locator('#strip button')).toHaveCount(0);
  await expect(layer('accessory')).toBeVisible();

  // Tapping the tile of the item he's wearing takes just that item off.
  await tap('#bar [data-id="accessory"]');
  await tap('#strip button.on');
  await expect(layer('accessory')).toBeHidden();
  await expect(layer('hat')).toBeVisible();

  // The onesie covers bottoms: wearing it takes bottoms off, and putting bottoms back takes it off.
  await tap('#bar [data-id="top"]');
  await tap('[data-id="dino-onesie"]');
  await expect(layer('bottoms')).toBeHidden();
  await tap('#bar [data-id="bottoms"]');
  await tap('#strip button >> nth=0');
  await expect(layer('bottoms')).toBeVisible();
  await expect(layer('top')).toBeHidden();

  await tap('#bar [data-id="fur"]');
  await tap('#strip button >> nth=2');
  expect(await page.locator('#teddy').evaluate(el => el.style.getPropertyValue('--fur'))).toBe('#f5f0ea');

  await tap('[data-act=surprise]');
  // Bottoms are left out when the surprise picks the onesie.
  for (const slot of ['hat', 'top', 'shoes', 'accessory']) await expect(layer(slot)).toBeVisible();

  await tap('[data-act=bath]');
  for (const slot of ['hat', 'top', 'bottoms', 'shoes', 'accessory']) await expect(layer(slot)).toBeHidden();

  // Session end (default 10 min) → yawn → pyjamas + sleep.
  await page.clock.fastForward('10:00');
  await page.clock.fastForward(2000);
  await expect(page.locator('body')).toHaveClass(/asleep/);
  await expect(layer('hat')).toHaveAttribute('data-item', 'nightcap');

  // Taps while asleep change nothing.
  await tap('#teddy');
  await expect(layer('hat')).toHaveAttribute('data-item', 'nightcap');
  await expect(page.locator('body')).toHaveClass(/asleep/);

  // Grown-up settings open after holding the corner gear for 3s.
  const openSettings = async () => {
    await page.locator('#corner').hover();
    await page.mouse.down();
    await page.clock.runFor(3100);
    await page.mouse.up();
    await expect(page.locator('#parent')).toBeVisible();
  };
  await openSettings();
  await page.click('#reset');
  await expect(page.locator('body')).not.toHaveClass(/asleep/);
  await expect(layer('hat')).toBeHidden();

  await openSettings();
  await page.click('#bedtime');
  await page.clock.runFor(2000);
  await expect(page.locator('body')).toHaveClass(/asleep/);
  await expect(layer('hat')).toHaveAttribute('data-item', 'nightcap');
});
