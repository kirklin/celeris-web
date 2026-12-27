import type { GlobEnvConfig } from "@celeris/core/env";
import type { PluginOption, ResolvedConfig } from "vite";
import { getAppConfigFileName } from "@celeris/core/env";
import { GLOB_CONFIG_FILE_NAME, GLOB_ENV_PREFIX } from "../constants.ts";

/**
 * Emits `_app.config.js`, which holds every `VITE_GLOB_*` variable so that they can be changed after the build.
 * The variable name comes from the same helper the app uses at runtime, so both sides always agree.
 * 生成 `_app.config.js`，其中包含所有 `VITE_GLOB_*` 变量，方便构建后直接修改。
 * 变量名与应用运行时使用同一个函数生成，两边始终一致。
 */
export function createConfigPluginConfig(shouldGenerateConfig: boolean): PluginOption {
  if (!shouldGenerateConfig) {
    return [];
  }
  let config: ResolvedConfig;
  return {
    name: "celeris:app-config",
    apply: "build",
    configResolved(resolvedConfig) {
      config = resolvedConfig;
    },
    transformIndexHtml() {
      return [{ tag: "script", attrs: { src: `${config.base}${GLOB_CONFIG_FILE_NAME}` }, injectTo: "head-prepend" }];
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: GLOB_CONFIG_FILE_NAME,
        source: createConfigSource(config.env),
      });
    },
  };
}

export function createConfigSource(env: Record<string, unknown>): string {
  const globEnv = Object.fromEntries(Object.entries(env).filter(([key]) => key.startsWith(GLOB_ENV_PREFIX)));
  const name = JSON.stringify(getAppConfigFileName(env as unknown as GlobEnvConfig));
  return `Object.defineProperty(window, ${name}, { value: Object.freeze(${JSON.stringify(globEnv, null, 2)}) });\n`;
}
