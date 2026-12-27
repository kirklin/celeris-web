import { defineConfig } from "tsdown";

const modules = ["env", "i18n", "menu", "permission", "request", "session", "tabs", "utils"];

export default defineConfig({
  entry: Object.fromEntries(modules.map(name => [name, `src/${name}/index.ts`])),
  platform: "neutral",
  fixedExtension: true,
  dts: true,
  // The repository uses the source directly, only the published package points to `dist`
  // 仓库内直接使用源码，只有发布出去的包指向 `dist`
  exports: { devExports: true },
  // Every import must be a declared dependency, nothing may be inlined silently
  // 所有导入都必须是已声明的依赖，不允许悄悄打进产物
  deps: { onlyBundle: [] },
});
