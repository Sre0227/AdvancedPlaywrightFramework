import {defineConfig, devices} from '@playwright/test';
import * as dotenv from 'dotenv';

function resolveBaseURL():string{

  if(process.env.BASE_URL) return process.env.BASE_URL;
  const env=(process.env.LP_ENV || 'qa').toLowerCase();

  switch(env){
    case 'qa':
      return process.env.QA_BASE_URL || "";
    case 'int':
      return process.env.INT_BASE_URL || "";
    default:
      console.warn(`Unknown environment: ${env}. Please set the BASE_URL environment variable.`);
      return "";
    }
  //return "";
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
    browserName : "chromium",
    navigationTimeout :215_000,
    trace : "retain-on-failure",
    screenshot : 'on',
    viewport: null,  // disables fixed viewport, uses browser's default full size
    launchOptions: {
        args: ['--start-maximized']  // launches browser maximized
    }
  },
  
})