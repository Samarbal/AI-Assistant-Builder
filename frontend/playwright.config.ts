import { defineConfig } from '@playwright/test'
import { browserBaseURL } from './tests/browser-server.js'

export default defineConfig({
  testDir: './tests/browser',
  use: { baseURL: browserBaseURL, browserName: 'chromium', channel: 'chromium' },
  globalSetup: './tests/browser-server.ts',
})
