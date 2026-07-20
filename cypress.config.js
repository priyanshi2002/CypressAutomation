const { defineConfig } = require('cypress')

module.exports = defineConfig({

  pageLoadTimeout: 120000,

  reporter: 'cypress-mochawesome-reporter',

  e2e: {

    baseUrl:
      'https://opensource-demo.orangehrmlive.com',

    setupNodeEvents(on, config) {

      // Mochawesome HTML report plugin
      require('cypress-mochawesome-reporter/plugin')(on)

      return config
    },

    // Screenshot automatically on test failure
    screenshotOnRunFailure: true,

    // Video recording
    video: true,

    // Retry failed tests in run mode
    retries: {

      runMode: 2,

      openMode: 0

    }

  }

})