import { setupDirectives } from "@celeris/vue";
import { logger } from "@kirklin/logger";
import { createApp } from "vue";
import App from "~/app/App.vue";
import { setupRouter } from "~/app/router";
import { setupErrorReload } from "~/app/setup/errorReload";
import { setupHttp } from "~/app/setup/http";
import { i18n } from "~/app/setup/i18n";
import { setupPermission } from "~/app/setup/permission";
import { setupQuery } from "~/app/setup/query";
import { setupTheme } from "~/app/setup/theme";
import { createStore } from "~/stores";

import "~/app/styles/index.css";

setupErrorReload();

const app = createApp(App);

// Configure store, everything below reads it
// 配置 store，下面的步骤都依赖它
app.use(createStore());

// Configure i18n
// 配置国际化
app.use(i18n);

// Configure theme
// 配置主题
setupTheme(app);

// Configure requests and vue-query
// 配置请求和 vue-query
setupHttp();
setupQuery(app);

// Register directives and permission checks
// 注册指令和权限判断
setupDirectives(app);
setupPermission(app);

// Configure routing and its guards
// 配置路由及路由守卫
setupRouter(app);

app.mount("#app");

logger.info("I'm ready!  ⸜(๑'ᵕ'๑)⸝⋆*");
