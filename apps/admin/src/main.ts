import { setupDirectives } from "@celeris/directives";

import { setupI18n } from "@celeris/locale";
import { createApp } from "vue";
import { setupVueQuery } from "~/apis";
import App from "~/App.vue";
import { initializeConfiguration } from "~/AppConfiguration";
import { setupPermissionDirective } from "~/directives/permission";
import { setupRouterGuard } from "~/router/guard";
import { router, setupRouter } from "./router";

import { setupStore } from "./store";

import "@celeris/styles";
import "uno.css";

// After a new deployment the old chunks are gone. Reload once to pick up the new ones
// 重新部署后旧的分块文件已不存在，刷新一次以加载新文件
window.addEventListener("vite:preloadError", (event) => {
  const RELOADED_AT_KEY = "PRELOAD_ERROR__RELOADED_AT";
  if (Date.now() - Number(sessionStorage.getItem(RELOADED_AT_KEY)) > 10_000) {
    event.preventDefault();
    sessionStorage.setItem(RELOADED_AT_KEY, String(Date.now()));
    location.reload();
  }
});

const app = createApp(App);

// Configure vue-query
// 配置 vue-query
setupVueQuery(app);

// Configure store
// 配置 store
setupStore(app);

// Configure routing
// 配置路由
setupRouter(app);

// Configure router guard
// 配置路由守卫
setupRouterGuard(router);

// Register global directive
// 注册全局指令
setupDirectives(app);
setupPermissionDirective(app);

void Promise.all([
  // Initialize internal system configuration
  // 初始化内部系统配置
  initializeConfiguration(),
  // Configure i18n
  // 配置国际化
  setupI18n(app),
]).finally(() => {
  app.mount("#app");
});
