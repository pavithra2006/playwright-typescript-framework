import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  timeout : 30*1000, //30sec
  testDir: './tests',
  testMatch:'**/*.spec.ts',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], //detailed console output
    ['line'], //line reporter
    ['dot'], //minimal console output
  ['html',{open:'never',output:'reports'}],
  ['json',{output:'reports/results.json'}], ['junit',{output:'reports/results.xml'}],
      ['./utils/CustomReporters.ts'],
      ['allure-playwright',{output:'allure-results'}]
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
     trace: 'on-first-retry',
     screenshot:'on',
    video:'retain-on-failure',
    headless:false,
    viewport:{height:1280,width:720},
    ignoreHTTPSErrors:true, //ignore ssl errors
    permissions:['geolocation']
  },
  // grep:/@master/,

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
