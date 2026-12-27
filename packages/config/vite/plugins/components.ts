import type { ComponentResolver } from "unplugin-vue-components";
import type { PluginOption } from "vite";
import Components from "unplugin-vue-components/vite";

export function createVueComponentsPluginConfig(): PluginOption {
  return Components({
    extensions: ["vue"],
    include: [/\.vue$/, /\.vue\?vue/],
    // Only what every feature uses. Everything else is imported by the file that needs it
    // 只包含各功能共用的组件，其他组件由使用它的文件自行导入
    dirs: ["src/shared/components"],
    dts: "autoResolver/components.d.ts",
    exclude: [/[\\/]node_modules[\\/]/, /[\\/]\.git[\\/]/, /[\\/]\.nuxt[\\/]/],
    resolvers: [
      CelerisAdminResolver(),
    ],
  });
}

/**
 * Resolver for CelerisAdmin
 * 解析 CelerisAdmin 使用的组件
 *
 * @author @kirklin
 */
export function CelerisAdminResolver(): ComponentResolver {
  return {
    type: "component",
    resolve: (name: string) => {
      // Resolver for Naive UI
      // 解析 Naive UI 的组件
      // @link https://www.naiveui.com/
      if (/^(?:N[A-Z]|n-[a-z])/.test(name)) {
        return { name, from: "naive-ui" };
      }
      if (/^(?:CA[A-Z]|ca-[a-z])/.test(name)) {
        return { name, from: "@celeris/vue" };
      }
    },
  };
}
