const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true, // 👈 grava vídeo
  e2e: {
    setupNodeEvents(on, config) {},
  },
});
