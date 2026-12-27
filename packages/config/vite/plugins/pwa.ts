/**
 * Zero-config PWA for Vite
 * https://github.com/antfu/vite-plugin-pwa
 */
import type { ViteEnvVariables } from "@celeris/core/env";
import { VitePWA } from "vite-plugin-pwa";
import { GLOB_CONFIG_FILE_NAME } from "../constants.ts";

/**
 * Create PWA plugin configuration
 * 创建PWA插件配置
 * @param env Vite environment variables Vite环境变量
 * @returns Vite plugin configuration array Vite插件配置数组
 */
export function createPWAPluginConfig(env: Partial<ViteEnvVariables>) {
  const { VITE_USE_PWA, VITE_GLOB_APP_TITLE, VITE_GLOB_APP_SHORT_NAME } = env;

  if (VITE_USE_PWA) {
    return VitePWA({
      registerType: "autoUpdate",
      workbox: {
        // Edited after the build, so it must never be served from the precache
        // 构建后可能被修改，不能进入预缓存
        globIgnores: ["**/node_modules/**/*", GLOB_CONFIG_FILE_NAME],
        // API requests must reach the server instead of falling back to index.html
        // 接口请求必须到达服务器，不能回退到 index.html
        navigateFallbackDenylist: [/^\/api(?:\/|$)/],
      },
      manifest: {
        name: VITE_GLOB_APP_TITLE,
        short_name: VITE_GLOB_APP_SHORT_NAME,
        theme_color: "#165DFF",
        icons: [
          {
            src: "/favicon.ico",
            sizes: "48x48",
            type: "image/x-icon",
          },
        ],
      },
    });
  }
  return [];
}
