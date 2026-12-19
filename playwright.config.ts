import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

//const envPath = path.resolve(__dirname, 'env', `.env.${process.env.ENV || 'prod'}`);
const envPath = path.resolve(__dirname,  `env/.env.${process.env.ENV || 'prod'}`);
//const envPath = path.join(__dirname, 'env', `.env.${process.env.ENV || 'prod'}`);
dotenv.config({ 
  path: envPath,
 // override: true // This forces the variables to load even if already "partially" set
});

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
//  grep:/@sanity/ , //specify tag by sai
//  grepInvert:/@regression/, //specify tag by sai
 // grep:/(?=.*@sanity)(?=*@regression)/, //specify tag by sai
  // To change the timeout globally for all the tests (default is 30000 ms/30 secs) - sai
 // timeout: 6000,

  //To apply a longer wait for all expect conditions (default is 5000 ms/5 secs) - sai
 // expect: {timeout:10000},


  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
 // retries: process.env.CI ? 2 : 0,
  //Retry locally
 // retries:3,// done by sai
  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : undefined,
  workers: 1,// local by sai
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
 // reporter: 'html',
 // reporter:'list'
 // reporter:[['html',{open:'always'}]],// done by sai
  reporter:[['html',{open:'always','outputFolder':'html-report'}],
            ['list'],
            ['line'],
            ['dot'],
            ['junit',{outputFile:'result.xml'}],
            ['json',{outputFile:'result.xml'}],
            ['allure-playwright']
                 ],// custom path done by sai

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
   // screenshot:'only-on-failure',//capture by sai
   // video:'retain-on-failure',
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
   // baseURL:"https://restful-booker.herokuapp.com",
   //baseURL:  process.env.BASE_URL,
   // viewport: { width: 1280, height: 720 },
    // ignoreHTTPSErrors: true,
    // headless: false,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',
    testIdAttribute:'dat-pw'// configured data-testid
  },

  /* Configure projects for major browsers */
  projects: [

        // 1. Setup project
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
       {
      name: 'admin-tests',
      testDir: './tests/admin', // Only runs tests in the admin folder
      use: {
        
        ...devices['Desktop Chrome'],
        storageState: '.auth/admin.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'customer-tests',
      testDir: './tests/customer', // Only runs tests in the customer folder
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/customer.json',
      },
      dependencies: ['setup'],
    },
    //************************* */
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    //  channel:chrome,
     // fullyParallel: true
    }/*,

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    }, */

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
