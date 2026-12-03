import { defineConfig, devices } from '@playwright/test';

const port = '4382';
const baseURL = 'http://127.0.0.1:' + port + '/pauta-mcp/';

export default defineConfig({
  testDir: './test/browser',
  workers: 1, // Os dois dispositivos compartilham a área de transferência do sistema.
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: 'node scripts/preview.mjs',
    env: { WEB_PORT: port },
    url: baseURL
  }
});
