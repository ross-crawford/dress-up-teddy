module.exports = {
  testDir: '.',
  use: { baseURL: 'http://localhost:4173', viewport: { width: 1024, height: 768 } },
  webServer: {
    command: 'npm run build && npm start -- -p 4173', cwd: '..', url: 'http://localhost:4173/unlock', timeout: 180000,
    reuseExistingServer: true, env: { PASSCODE: '1234', AUTH_SECRET: 'test-secret' },
  },
};
