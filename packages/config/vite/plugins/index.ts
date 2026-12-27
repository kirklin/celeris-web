import type { ViteEnvVariables } from "@celeris/core/env";
import type { PluginOption } from "vite";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";

import { createAutoImportPluginConfig } from "./autoImport.ts";
import { createVueComponentsPluginConfig } from "./components.ts";
import { createVueDevToolsPluginConfig } from "./devTools.ts";
import { createConfigPluginConfig } from "./generateConfig.ts";
import { createInspectPluginConfig } from "./inspect.ts";
import { createPWAPluginConfig } from "./pwa.ts";
import { createVisualizerPluginConfig } from "./visualizer.ts";

/**
 * Configure the Vite plugins.
 *
 * @param rootDir The root directory of the project.
 * @param viteEnv The Vite environment variables.
 * @param isProductionBuild Whether the current command is for a production build.
 */
export function configVitePlugins(
  rootDir: string,
  viteEnv: Partial<ViteEnvVariables>,
  isProductionBuild: boolean,
): Array<PluginOption | PluginOption[]> {
  const vitePlugins: Array<PluginOption | PluginOption[]> = [];

  // Add the Vue plugin.
  // 添加 Vue 插件
  vitePlugins.push(vue());

  // Add the Vue JSX plugin.
  // 添加 Vue JSX 插件
  vitePlugins.push(vueJsx());

  // Add the unplugin-auto-import plugin.
  // 添加 unplugin-auto-import 插件
  // https://github.com/antfu/unplugin-auto-import
  vitePlugins.push(createAutoImportPluginConfig());

  // Add the unplugin-vue-components plugin.
  // 添加 unplugin-vue-components 插件
  // https://github.com/antfu/unplugin-vue-components
  vitePlugins.push(createVueComponentsPluginConfig());

  // Add the Tailwind CSS plugin. Its options live in the stylesheet of the app
  // 添加 Tailwind CSS 插件，其配置写在应用的样式文件中
  vitePlugins.push(tailwindcss());

  // Add the GenerateConfig plugin.
  // 添加 生成配置 插件
  vitePlugins.push(createConfigPluginConfig(viteEnv.VITE_GLOB_BUILD_GENERATE_CONFIG ?? true));

  // Add the rollup-plugin-visualizer
  // 添加 打包分析 插件
  // https://github.com/btd/rollup-plugin-visualizer
  viteEnv.VITE_USE_BUILD_ANALYZER && vitePlugins.push(createVisualizerPluginConfig());

  // Add the vite-plugin-inspect
  // https://github.com/antfu/vite-plugin-inspect
  // Visit http://localhost:8888/__inspect/ to see the inspector
  vitePlugins.push(createInspectPluginConfig());

  // Add the vue dev tools plugin
  // 添加 vue 开发者工具 插件
  // https://github.com/webfansplz/vite-plugin-vue-devtools
  vitePlugins.push(createVueDevToolsPluginConfig());

  // The following plugins only work in the production environment
  // 生产环境才会添加的插件
  if (isProductionBuild) {
    // Add the vite-plugin-pwa
    // 添加 PWA 插件
    vitePlugins.push(createPWAPluginConfig(viteEnv));
  }

  return vitePlugins;
}
