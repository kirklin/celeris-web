import type { Router, RouteRecordRaw } from "vue-router";
import { PageConstants } from "@celeris/constants";
import { RootRoute } from "~/router/routes";
import { PAGE_NOT_FOUND_ROUTE } from "~/router/routes/basic";
import { createLoginLocation, getLoginRedirect, isPageNotFound } from "~/router/utils";
import { usePermissionStoreWithOut } from "~/store/modules/permission";
import { useUserStoreWithOut } from "~/store/modules/user";

const LOGIN_PATH = PageConstants.BASE_LOGIN;
const ROOT_PATH = RootRoute.path;
const whitePathList: PageConstants[] = [LOGIN_PATH];
export function createPermissionGuard(router: Router) {
  const userStore = useUserStoreWithOut();
  const permissionStore = usePermissionStoreWithOut();
  router.beforeEach(async (to, from) => {
    if (
      from.path === ROOT_PATH
      && to.path === PageConstants.BASE_HOME
      && userStore.getUserInfo?.homePageUrl
      && userStore.getUserInfo.homePageUrl !== PageConstants.BASE_HOME
    ) {
      return userStore.getUserInfo.homePageUrl;
    }

    const token = userStore.getToken;
    // Whitelist can be directly entered
    if (whitePathList.includes(to.path as PageConstants)) {
      if (to.path === LOGIN_PATH && token) {
        const shouldPasswordExpired = userStore.getShouldPasswordExpired;
        try {
          await userStore.performAfterLoginAction(false);
          if (!shouldPasswordExpired) {
            return getLoginRedirect(to) || "/";
          }
        } catch {
          //
        }
      }
      return true;
    }

    // token or user does not exist
    if (!token) {
      // You can access without permission. You need to set the routing meta.ignoreAuth to true
      if (to.meta.shouldIgnoreAuth) {
        return true;
      }

      return createLoginLocation(to.fullPath);
    }

    // Jump to the 404 page after processing the login
    if (
      from.path === LOGIN_PATH
      && isPageNotFound(to)
      && to.fullPath !== (userStore.getUserInfo?.homePageUrl || PageConstants.BASE_HOME)
    ) {
      return userStore.getUserInfo?.homePageUrl || PageConstants.BASE_HOME;
    }

    // `updatedAt` is not persisted, so the user and their roles are fetched again after every reload
    // `updatedAt` 不会持久化，因此每次刷新页面都会重新获取用户信息和角色
    if (!userStore.getUpdatedAt) {
      try {
        await userStore.getUserInfoAction();
      } catch {
        // The token was rejected and cleared. Any other failure falls back to the persisted user
        // 令牌已失效并被清除。其他失败则继续使用本地保存的用户信息
        if (!userStore.getToken) {
          return createLoginLocation(to.fullPath);
        }
      }
    }

    if (permissionStore.getShouldAddRouteDynamically) {
      return true;
    }

    const routes = await permissionStore.buildRoutesAction();
    routes.forEach((route) => {
      router.addRoute(route);
    });

    router.addRoute(PAGE_NOT_FOUND_ROUTE as unknown as RouteRecordRaw);

    permissionStore.setShouldAddRouteDynamically(true);

    // The routes were just added, so the location has to be resolved again
    // 路由刚刚添加完成，需要重新解析目标地址
    return { path: to.path, query: to.query, hash: to.hash, replace: true };
  });
}
