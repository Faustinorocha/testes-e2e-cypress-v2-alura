const { defineConfig } = require('cypress');

module.exports = defineConfig({
  viewportWidth: 1200,
  vivewportHeight: 990,
  e2e: {
    baseUrl: 'http://localhost:3000',

  },
  env: {
    mobileViewportWidthBreakpoint: 420,
    
  }
});
