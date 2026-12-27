import { createViteConfig } from "@celeris/config/vite";

export default createViteConfig({
  overrides: {
    assetsInclude: ["**/*.svg"],
    build: {
      assetsInlineLimit: 0,
    },
  },
});
