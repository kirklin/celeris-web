import kirklin from "@kirklin/eslint-config";

const FRAMEWORKS = ["vue", "vue-*", "@vue/*", "pinia", "naive-ui", "react", "react-*"];

/**
 * Which way imports may point. Shared rules stay free of a framework, and no feature depends on another.
 * 允许的依赖方向。公共规则不依赖任何框架，各功能之间互不依赖。
 *
 * packages: vue → core, theme · api → core
 * apps/admin/src: app → features → stores → shared
 */
const FORBIDDEN_IMPORTS = {
  "packages/core/src": ["@celeris/*", ...FRAMEWORKS],
  "packages/theme/src": ["@celeris/*", ...FRAMEWORKS],
  "packages/api/src": ["@celeris/*", "!@celeris/core", ...FRAMEWORKS],
  "packages/vue/src": ["@celeris/*", "!@celeris/core", "!@celeris/theme"],
  "services": ["@celeris/*", "!@celeris/api", "!@celeris/core", ...FRAMEWORKS],
  "apps/admin/src/shared": ["~/app/*", "~/features/*", "~/stores/*"],
  "apps/admin/src/stores": ["~/app/*", "~/features/*"],
  "apps/admin/src/features": ["~/app/*", "~/features/*"],
};

export default kirklin({
  formatters: true,
  typescript: true,
  pnpm: true,
  vue: {
    a11y: false,
  },
}, {
  rules: {
    // Everything here is compiled by a bundler, and enums are part of the public API
    "erasable-syntax-only/enums": "off",
  },
}, {
  // The preset also enforces `trustPolicy: no-downgrade`, which is switched off for now in pnpm-workspace.yaml.
  // Remove this block to enforce it again
  files: ["pnpm-workspace.yaml"],
  rules: {
    "pnpm/yaml-enforce-settings": ["error", {
      settings: {
        minimumReleaseAgeExcludePrune: true,
        shellEmulator: true,
      },
    }],
    // TypeScript is in two catalogs on purpose
    "pnpm/yaml-no-duplicate-catalog-item": ["error", { allow: ["typescript"] }],
  },
}, ...Object.entries(FORBIDDEN_IMPORTS).map(([folder, group]) => ({
  files: [`${folder}/**/*.{ts,vue}`],
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [{ group, message: "Imports only point one way, see FORBIDDEN_IMPORTS in eslint.config.js." }],
    }],
  },
})));
