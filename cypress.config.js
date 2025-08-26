const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    supportFile: 'cypress/support/e2e.js',   // <- importante
    specPattern: 'cypress/e2e/**/*.cy.js',
    video: false,
  },
  env: {
    username: 'standard_user',
    password: 'secret_sauce',
    API_BASE: 'https://restful-booker.herokuapp.com'
  }
})
