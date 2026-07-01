const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 60000,

  use: {
    browserName: 'chromium',
    headless: false,
    viewport: {
      width: 1400,
      height: 900
    },
    actionTimeout: 10000,
    navigationTimeout: 60000,
  }
});