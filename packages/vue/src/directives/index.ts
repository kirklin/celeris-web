import type { App } from "vue";
import { vCopy } from "./copy";
import { vRipple } from "./ripple";

export { vCopy, vRipple };
export type { CopyOptions } from "./copy";

/**
 * Register every directive of this package, so that templates can use them without an import
 * 注册本包的所有指令，模板中无需导入即可使用
 */
export function setupDirectives(app: App): void {
  app.directive("copy", vCopy);
  app.directive("ripple", vRipple);
}
