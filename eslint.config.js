import kirklin from "@kirklin/eslint-config";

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
});
