const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: "cypress/e2e/**/*.{js,jsx,ts,tsx,feature}",
    excludeSpecPattern: "cypress/e2e/other/*.js",
    baseUrl: "https://www.noetherip.com",
    chromeWebSecurity: false,
    experimentalSessionAndOrigin: true,
    experimentalStudio: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 120000,
    chromeWebSecurity: false,
    viewportWidth: 1920,
    viewportHeight: 1080,
    env: {
    first_name: "Sarah",
    browser: "chrome",
    headless: true,
    webdriveruni_homepage: "https://www.noetherip.com/login"
    }
    },
   });