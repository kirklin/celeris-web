import type { Router } from "vue-router";
import { openWindow } from "@celeris/core/utils";

/**
 * 创建一个外部链接守卫，当路由切换时打开外部链接，而不是切换路由
 * Creates an external link guard that opens an external link when the route is switched
 * @param router - 路由对象。
 */
export function createExternalLinkGuard(router: Router): void {
  router.beforeEach(({ meta }) => {
    if (meta.externalLink) {
      openWindow(meta.externalLink);
      return false;
    }
    return true;
  });
}
