import type { PluginOption } from "vite";
import AutoImport from "unplugin-auto-import/vite";

export function createAutoImportPluginConfig(): PluginOption {
  // https://github.com/antfu/unplugin-auto-import
  return AutoImport({
    imports: [
      "vue",
      "vue-router",
      "vue-i18n",
      "@vueuse/core",
      {
        "pinia": [
          "storeToRefs",
        ],
        "naive-ui": [
          "useDialog",
          "useMessage",
          "useNotification",
        ],
        "@celeris/vue": [
          "useScreen",
        ],
      },
    ],
    dts: "autoResolver/auto-imports.d.ts",
    dirs: [
      "src/shared/composables",
    ],
    vueTemplate: true,
  });
}
