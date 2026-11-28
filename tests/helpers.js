async function login(page) {
  await page.goto('/unlock');
  for (const d of '1234') await page.getByRole('button', { name: d, exact: true }).click();
  await page.waitForURL('/');
}

// Record what the games say instead of speaking it.
async function captureSpeech(page) {
  await page.addInitScript(() => {
    window.said = [];
    speechSynthesis.speak = u => window.said.push(u.text);
  });
  return () => page.evaluate(() => window.said.at(-1));
}

module.exports = { login, captureSpeech };
