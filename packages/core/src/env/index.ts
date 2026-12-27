// The Vite config loads this file with Node directly, so it must not import other files of this package
// Vite 配置会通过 Node 直接加载此文件，因此不能引用本包的其他文件

/**
 * The part of the environment the app may change after the build, through `_app.config.js`
 * 构建后仍可通过 `_app.config.js` 修改的环境变量
 */
export interface GlobEnvConfig {
  BASE_URL: string;
  MODE: string;
  DEV: boolean;
  PROD: boolean;
  SSR: boolean;

  /**
   * Site title
   * 网站标题
   */
  VITE_GLOB_APP_TITLE: string;
  /**
   * Service interface url
   * 接口地址
   */
  VITE_GLOB_API_URL: string;
  /**
   * Basic interface address SSR
   * 服务端渲染时使用的接口地址
   */
  VITE_GLOB_API_URL_SSR: string;
  /**
   * Basic interface address prefix
   * 接口路径前缀
   */
  VITE_GLOB_API_URL_PREFIX: string;
  /**
   * Project abbreviation
   * 项目简称
   */
  VITE_GLOB_APP_SHORT_NAME: string;

  /**
   * Whether to generate a configuration file
   * 是否生成配置文件
   */
  VITE_GLOB_BUILD_GENERATE_CONFIG: boolean;
}

// App environment variables, the ones without `GLOB` are only read by the build
// 应用程序环境变量，不带 `GLOB` 的只在构建时使用
export interface ViteEnvVariables extends GlobEnvConfig {
  /**
   * Port of the dev server
   * 开发服务器端口号
   */
  VITE_PORT: number;

  /**
   * Whether to analyze build
   * 是否分析构建
   */
  VITE_USE_BUILD_ANALYZER: boolean;

  /**
   * Whether to enable PWA
   * 是否开启 PWA
   */
  VITE_USE_PWA: boolean;

  /**
   * The public path when deployed
   * 部署时的公共路径
   */
  VITE_PUBLIC_PATH: string;

  /**
   * Proxy configuration
   * 代理配置
   */
  VITE_PROXY: [string, string][];

  /**
   * Whether to remove console in production environment
   * 是否在生产环境中去除 console
   */
  VITE_DROP_CONSOLE: boolean;
}

export interface GlobConfig {
  /**
   * Site title
   * 网站标题
   */
  APP_TITLE: string;
  /**
   * Service interface url
   * 接口地址
   */
  API_URL: string;
  /**
   * Basic interface address SSR
   * 服务端渲染时使用的接口地址
   */
  API_URL_SSR: string;
  /**
   * Basic interface address prefix
   * 接口路径前缀
   */
  API_URL_PREFIX: string;
  /**
   * Project abbreviation
   * 项目简称
   */
  APP_SHORT_NAME: string;
}

/**
 * The name of the global variable `_app.config.js` defines. The build and the app both ask this function.
 * `_app.config.js` 定义的全局变量名，构建和应用都通过此函数获取。
 */
export function getAppConfigFileName(env: Pick<GlobEnvConfig, "VITE_GLOB_APP_SHORT_NAME">): string {
  const shortName: string = env?.VITE_GLOB_APP_SHORT_NAME || "__APP";
  return `__PRODUCTION__${shortName}__CONF__`.toUpperCase().replace(/\s/g, "");
}

/**
 * Read the app configuration from the environment
 * 从环境变量中读取应用配置
 */
export function getAppGlobalConfig(env: GlobEnvConfig): GlobConfig {
  const { VITE_GLOB_APP_TITLE, VITE_GLOB_API_URL, VITE_GLOB_APP_SHORT_NAME, VITE_GLOB_API_URL_SSR, VITE_GLOB_API_URL_PREFIX }
    = getRuntimeEnv(env);

  if (!/^[a-z_]*$/i.test(VITE_GLOB_APP_SHORT_NAME ?? "")) {
    console.warn("VITE_GLOB_APP_SHORT_NAME can only contain letters and underscores. Change it and run again.");
  }

  return {
    APP_TITLE: VITE_GLOB_APP_TITLE || "",
    API_URL: VITE_GLOB_API_URL || "",
    APP_SHORT_NAME: VITE_GLOB_APP_SHORT_NAME || "",
    API_URL_SSR: VITE_GLOB_API_URL_SSR || "",
    API_URL_PREFIX: VITE_GLOB_API_URL_PREFIX || "",
  };
}

/**
 * The prefix of every key the app writes to the browser storage.
 * It contains the version, so data saved by an older version is never read by a newer one.
 * 应用写入浏览器存储时使用的键前缀，其中包含版本号，新版本不会读到旧版本保存的数据。
 */
export function createStorageName(env: GlobEnvConfig, version: string): string {
  const { VITE_GLOB_APP_SHORT_NAME, MODE = "" } = getRuntimeEnv(env);
  return `${VITE_GLOB_APP_SHORT_NAME}_${MODE}_${version}_`.toUpperCase();
}

/**
 * `_app.config.js` wins in production; the values baked in at build time are the fallback when it is missing
 * 生产环境优先使用 `_app.config.js`，文件缺失时使用构建时写入的值
 */
function getRuntimeEnv(env: GlobEnvConfig): GlobEnvConfig {
  // Build tools run this file too, and they have no window
  // 构建工具也会执行本文件，此时没有 window
  const { window: browserWindow } = globalThis as unknown as { window?: Record<string, Partial<GlobEnvConfig> | undefined> };
  return env.DEV ? env : { ...env, ...browserWindow?.[getAppConfigFileName(env)] };
}
