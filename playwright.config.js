import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './test/browser',
  workers: 1, // Os dois dispositivos compartilham a área de transferência do sistema.
  use: { baseURL: 'http://127.0.0.1:4320/pauta-mcp/', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: 'node scripts/preview.mjs',
    url: 'http://127.0.0.1:4320/pauta-mcp/',
    reuseExistingServer: !process.env.CI
  }
});
