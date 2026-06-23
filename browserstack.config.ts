import { defineConfig } from '@playwright/test';
 
function getBrowserStackWsEndpoint() {
  //const username = process.env.BROWSERSTACK_USERNAME;
  //const accessKey = process.env.BROWSERSTACK_ACCESS_KEY;

  const username = 'sreenathgudia_rmAkTV';
  const accessKey = 'XVDejMHvojY4cLt1wg1q';

  const caps = {
    browser: 'chrome',
    browser_version: 'latest',
    os: 'Windows',
    os_version: '11',
    name: 'My Test',
    build: `build-${Date.now()}`,
    project: 'My Project',
    'browserstack.username': username,
    'browserstack.accessKey': accessKey,
  };
 
  const capsEncoded = encodeURIComponent(JSON.stringify(caps));
  return `wss://cdp.browserstack.com/playwright?caps=${capsEncoded}`;
}
 
export default defineConfig({
   testDir :"./src/tests",
  timeout : 215_000,
  reporter : [
    [
      "allure-playwright",
      {
        resultsDir: "allure-results",
      },
    ],
  ],
  fullyParallel : true,
  expect :{
    timeout : 215_000
  },
  use: {
    connectOptions: {
      wsEndpoint: getBrowserStackWsEndpoint(),
    },
    navigationTimeout :215_000,
    trace : "retain-on-failure",
    screenshot : 'on',
    viewport: { width: 1920, height: 1080 },  // disables fixed viewport, uses browser's default full size
    launchOptions: {
        args: ['--start-maximized']  // launches browser maximized
    }
  },
});