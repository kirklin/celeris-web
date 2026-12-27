import type { Rolldown, UserConfig } from "vite";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { updateEnvVariables } from "./env.ts";
import { configVitePlugins } from "./plugins/index.ts";
import { configureProxy } from "./proxy.ts";

type CodeSplittingGroup = NonNullable<Rolldown.CodeSplittingOptions["groups"]>[number];

export async function createApplicationViteConfig(command: "build" | "serve", mode: string, cwd: string) {
  const root = cwd;
  const isProductionBuild = command === "build";
  const env: Record<string, string> = loadEnv(mode, root);
  const viteEnv = updateEnvVariables(env);
  const {
    VITE_PORT,
    VITE_PROXY,
    VITE_PUBLIC_PATH,
    VITE_DROP_CONSOLE,
  } = viteEnv;
  const plugins = configVitePlugins(root, viteEnv, isProductionBuild);
  const pathResolve = (pathname: string) => resolve(root, ".", pathname);

  const applicationConfig: UserConfig = {
    root,
    base: VITE_PUBLIC_PATH,

    resolve: {
      alias: {
        "vue-i18n": "vue-i18n/dist/vue-i18n.esm-bundler.js",
        "~/": `${pathResolve("src")}/`,
      },
    },
    optimizeDeps: {
      // The auto import plugin asks for this one, but a bundled copy next to the source would be a second instance of it
      // 自动导入插件会将其加入预构建，但预构建的副本与源码同时存在时会产生两个实例
      exclude: ["@celeris/vue"],
    },
    server: {
      port: VITE_PORT,
      open: true,
      proxy: configureProxy(VITE_PROXY),
    },
    build: {
      chunkSizeWarningLimit: 1000,
      rolldownOptions: {
        treeshake: {
          manualPureFunctions: VITE_DROP_CONSOLE ? ["console.log"] : [],
        },
        output: {
          chunkFileNames: "assets/js/[name]-[hash].js",
          entryFileNames: "assets/js/[name]-[hash].js",
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
          codeSplitting: {
            groups: createChunkGroups(),
          },
        },
      },
    },
    plugins,
  };
  return applicationConfig;
}

/**
 * Dependencies change far less often than the app, so they get their own files and stay cached between releases.
 * `$initial` limits a group to what the first page needs: the rest stays with the pages that import it.
 * 依赖的更新频率远低于业务代码，单独成文件后，发版不会使其缓存失效。
 * `$initial` 表示只包含首屏需要的模块，其余模块跟随引用它们的页面加载。
 */
function createChunkGroups(): CodeSplittingGroup[] {
  return [
    {
      name: "vue",
      tags: ["$initial"],
      test: /node_modules[\\/](?:@vue|vue|vue-router|pinia|vue-i18n|@intlify)[\\/]/,
      priority: 40,
    },
    {
      name: "naive-ui",
      tags: ["$initial"],
      test: /node_modules[\\/](?:naive-ui|vueuc|vooks|vdirs|css-render|@css-render|seemly|treemate|evtd|date-fns|date-fns-tz|async-validator)[\\/]/,
      priority: 30,
    },
    {
      name: "vendor",
      tags: ["$initial"],
      test: /node_modules[\\/]/,
      priority: 20,
    },
    {
      name: "echarts",
      test: /node_modules[\\/](?:echarts|zrender|vue-echarts)[\\/]/,
      priority: 10,
    },
  ];
}
