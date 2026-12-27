import { defineConfig } from "tsdown";
import vue from "unplugin-vue/rolldown";

export default defineConfig({
  entry: "src/index.ts",
  platform: "neutral",
  fixedExtension: true,
  plugins: [vue({ isProduction: true })],
  dts: { tsc: { vue: true } },
  // The repository uses the source directly, only the published package points to `dist`
  // 仓库内直接使用源码，只有发布出去的包指向 `dist`
  exports: { devExports: true },
  // Every import must be a declared dependency, nothing may be inlined silently
  // 所有导入都必须是已声明的依赖，不允许悄悄打进产物
  deps: { onlyBundle: [] },
});
