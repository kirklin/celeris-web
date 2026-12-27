import type { PluginOption } from "vite";
import UnoCSS from "unocss/vite";

/**
 * Options live in the app's `uno.config.ts`, so that editor extensions read the same config as the build
 * 选项写在应用的 `uno.config.ts` 中，编辑器插件与构建读取的是同一份配置
 */
export function createUnoCSSPluginConfig(): PluginOption {
  return UnoCSS();
}
