import type { Router } from "vue-router";
import { queryClient } from "~/app/setup/query";
import { PageConstants } from "~/shared/constants";
import { useAccessStore } from "~/stores/access";
import { useTabsStore } from "~/stores/tabs";
import { useUserStore } from "~/stores/user";

/**
 * Creates a state guard that clears everything about the user when the login page is entered
 * 创建一个状态守卫，进入登录页时清除与用户有关的所有数据
 * @param router - 路由对象。
 */
export function createStateGuard(router: Router): void {
  router.afterEach((to) => {
    if (to.path === PageConstants.BASE_LOGIN) {
      useUserStore().resetUserState();
      useAccessStore().resetAccessState();
      useTabsStore().resetTabsState();
      queryClient.clear();
    }
  });
}
