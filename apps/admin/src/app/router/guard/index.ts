import type { Router } from "vue-router";
import { createAccessGuard } from "./accessGuard";
import { createExternalLinkGuard } from "./externalLinkGuard";
import { createPageGuard } from "./pageGuard";
import { createProgressGuard } from "./progressGuard";
import { createStateGuard } from "./stateGuard";

// Don't change the order of creation
// 不要改变创建的顺序
export function setupRouterGuard(router: Router): void {
  createProgressGuard(router);
  createAccessGuard(router);
  createExternalLinkGuard(router);
  createPageGuard(router);
  createStateGuard(router);
}
