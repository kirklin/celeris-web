import type { Router } from "vue-router";
import { getLoginRedirect } from "@celeris/core/session";
import { PageConstants } from "~/shared/constants";
import { useAccessStore } from "~/stores/access";
import { useUserStore } from "~/stores/user";
import { isPageNotFound, loadAccess } from "../access";
import { createLoginLocation } from "../login";

/**
 * Only lets users in who are logged in, and gives them their pages first
 * 只允许已登录的用户访问，并在进入前准备好其可访问的页面
 */
export function createAccessGuard(router: Router): void {
  const userStore = useUserStore();
  const accessStore = useAccessStore();

  router.beforeEach(async (to, from) => {
    const isLoginPage = to.path === PageConstants.BASE_LOGIN;

    if (!userStore.token) {
      // You can access without permission. You need to set the routing meta.shouldIgnoreAuth to true
      // 无需登录即可访问的页面，需要将路由的 meta.shouldIgnoreAuth 设置为 true
      return isLoginPage || to.meta.shouldIgnoreAuth ? true : createLoginLocation(getOriginalPath(to));
    }

    if (!userStore.isUserFetched) {
      try {
        await userStore.fetchUserInfo();
      } catch {
        // The token was rejected and cleared. Any other failure falls back to the persisted user
        // 令牌已失效并被清除。其他失败则继续使用本地保存的用户信息
        if (!userStore.token) {
          return isLoginPage ? true : createLoginLocation(getOriginalPath(to));
        }
      }
    }

    // Already logged in, there is nothing to do on the login page
    // 已经登录，无需再进入登录页
    if (isLoginPage) {
      return getLoginRedirect(to.query.redirect, PageConstants.BASE_LOGIN) ?? PageConstants.ROOT;
    }

    if (accessStore.isLoaded) {
      return true;
    }
    await loadAccess();
    const path = getOriginalPath(to);
    // The page asked for may be out of reach for the account that logged in
    // 登录的账号可能无权访问之前的页面
    const isOutOfReach = from.path === PageConstants.BASE_LOGIN && isPageNotFound(router, path);
    // The routes were just added, so the location has to be resolved again
    // 路由刚刚添加完成，需要重新解析目标地址
    return { path: isOutOfReach ? PageConstants.ROOT : path, replace: true };
  });
}

/**
 * The address the user asked for, before a route redirected it
 * 用户原本访问的地址，即路由重定向之前的地址
 */
function getOriginalPath({ fullPath, redirectedFrom }: { fullPath: string; redirectedFrom?: { fullPath: string } }): string {
  return redirectedFrom?.fullPath ?? fullPath;
}
