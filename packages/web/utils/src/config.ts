import type { GlobConfig, GlobEnvConfig } from "@celeris/types";
import { version } from "../package.json";

/**
 * Get the configuration file variable name
 * @param env
 */
export function getAppConfigFileName(env: GlobEnvConfig): string {
  const shortName: string = env?.VITE_GLOB_APP_SHORT_NAME || "__APP";
  return `__PRODUCTION__${shortName}__CONF__`.toUpperCase().replace(/\s/g, "");
}

export function getAppGlobalConfig(env: GlobEnvConfig): GlobConfig {
  const { VITE_GLOB_APP_TITLE, VITE_GLOB_API_URL, VITE_GLOB_APP_SHORT_NAME, VITE_GLOB_API_URL_SSR, VITE_GLOB_API_URL_PREFIX }
    = getAppGlobalEnvConfig(env);

  if (!/^[a-z_]*$/i.test(VITE_GLOB_APP_SHORT_NAME)) {
    console.warn(
      "VITE_GLOB_APP_SHORT_NAME Variables can only be characters/underscores, please modify in the environment variables and re-running.",
    );
  }

  return {
    APP_TITLE: VITE_GLOB_APP_TITLE || "",
    API_URL: VITE_GLOB_API_URL || "",
    APP_SHORT_NAME: VITE_GLOB_APP_SHORT_NAME || "",
    API_URL_SSR: VITE_GLOB_API_URL_SSR || "",
    API_URL_PREFIX: VITE_GLOB_API_URL_PREFIX || "",
  };
}

function createStorageKeyPrefix(env: GlobEnvConfig): string {
  const AppConfig: GlobEnvConfig = getAppGlobalEnvConfig(env);
  const mode = AppConfig?.MODE || "";
  return `${AppConfig?.VITE_GLOB_APP_SHORT_NAME}_${mode}`.toUpperCase();
}

// Generate cache key according to version
export function createStorageName(env: GlobEnvConfig): string {
  return `${createStorageKeyPrefix(env)}_${version}_`.toUpperCase();
}

/**
 * `_app.config.js` wins in production; the values baked in at build time are the fallback when it is missing
 * 生产环境优先使用 `_app.config.js`，文件缺失时使用构建时写入的值
 */
function getAppGlobalEnvConfig(env: GlobEnvConfig): GlobEnvConfig {
  if (env.DEV || typeof window === "undefined") {
    return env;
  }
  const runtimeConfig = (window as unknown as Record<string, Partial<GlobEnvConfig> | undefined>)[getAppConfigFileName(env)];
  return { ...env, ...runtimeConfig };
}
