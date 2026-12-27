import type { RouteRecordRaw } from "vue-router";
import { PageConstants } from "~/shared/constants";

// The parent of every page behind the login
// 登录后所有页面的父路由
export const LAYOUT_NAME = "Layout";

// 404 on a page
// 页面未找到
export const PAGE_NOT_FOUND_NAME = "PageNotFound";

export const LoginRoute: RouteRecordRaw = {
  path: PageConstants.BASE_LOGIN,
  name: "Login",
  component: () => import("~/features/login/pages/LoginPage.vue"),
  meta: {
    title: "login.title",
    shouldHideInTabs: true,
  },
};

/**
 * The layout with the 404 page in it. The pages of the user are added to it after logging in, see `access.ts`.
 * 布局及其中的 404 页面。登录后，用户可以访问的页面会添加到这里，见 `access.ts`。
 */
export function createLayoutRoute(getHomePath: () => string): RouteRecordRaw {
  return {
    path: PageConstants.ROOT,
    name: LAYOUT_NAME,
    component: () => import("~/app/layout/AppLayout.vue"),
    redirect: getHomePath,
    children: [
      {
        path: "/:path(.*)*",
        name: PAGE_NOT_FOUND_NAME,
        component: () => import("~/app/pages/NotFoundPage.vue"),
        meta: {
          title: "layout.pageNotFound",
          shouldHideInTabs: true,
          shouldHideBreadcrumb: true,
        },
      },
    ],
  };
}
