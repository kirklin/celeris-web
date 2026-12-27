import type { App } from "vue";
import type { Router } from "vue-router";
import { createRouter, createWebHashHistory } from "vue-router";
import { getHomePath, setupAccess } from "./access";
import { createLayoutRoute, LoginRoute } from "./basicRoutes";
import { setupRouterGuard } from "./guard";

export const router: Router = createRouter({
  history: createWebHashHistory(),
  routes: [LoginRoute, createLayoutRoute(() => getHomePath(router))],
  strict: true,
});

export function setupRouter(app: App): void {
  setupAccess(router);
  setupRouterGuard(router);
  app.use(router);
}
