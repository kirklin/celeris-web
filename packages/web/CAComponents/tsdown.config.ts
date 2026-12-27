import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "src/index.ts",
  platform: "neutral",
  fixedExtension: true,
  dts: true,
  // Every import must be a declared dependency, nothing may be inlined silently
  // 所有导入都必须是已声明的依赖，不允许悄悄打进产物
  deps: { onlyBundle: [] },
});
