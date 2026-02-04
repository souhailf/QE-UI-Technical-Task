import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for GOV.UK Holiday Calculator Tests
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests/specs',
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Run tests one at a time (sequential execution for demo visibility) */
  workers: 2,
  
  /* Reporter to use */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['list']
  ],
  
  /* Shared settings for all the projects below */
  use: {
    /* Base URL to use in actions like `await page.goto('/')` */
    baseURL: 'https://www.gov.uk',
    
    /* Run with visible browser */
    headless: false,
    
    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',
    
    /* Screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Video on failure */
    video: 'retain-on-failure',
    
    /* Maximum time each action can take */
    actionTimeout: 10000,
  },

  /* Configure projects for Chrome and Edge (both Chromium-based) */
  projects: [
    {
      name: 'chromium',
      use: { 
        viewport: null,
        launchOptions: {
          args: ['--start-maximized']
        }
      },
    },

   
  ],

  /* Global timeout for each test */
  timeout: 60000,
});
