module.exports = {
  testDir: '.',
  use: { baseURL: 'http://localhost:4173', viewport: { width: 1024, height: 768 } },
  webServer: { command: 'node server.js', cwd: __dirname, url: 'http://localhost:4173', reuseExistingServer: true },
};
