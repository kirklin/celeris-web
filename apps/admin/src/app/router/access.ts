import type { Router } from "vue-router";
import { flattenMenu } from "@celeris/core/menu";
import { PageConstants } from "~/shared/constants";
import { useAccessStore } from "~/stores/access";
import { useSettingStore } from "~/stores/setting";
import { useUserStore } from "~/stores/user";
import { LAYOUT_NAME, PAGE_NOT_FOUND_NAME } from "./basicRoutes";
import { createRoutes } from "./createRoutes";
import { featurePages, staticMenus } from "./pages";

let removeAccessRoutes: (() => void)[] = [];

/**
 * Work out what the user may open and replace the routes with it
 * 计算用户可以访问的页面，并更新路由
 */
export async function loadAccess(): Promise<void> {
  await useAccessStore().loadAccess(featurePages, staticMenus);
}

/**
 * Let the routes follow the access store, and the access store follow the roles.
 * Nobody has to rebuild the menu by hand: changing the roles or the permission mode is enough.
 * 路由跟随 access store 更新，access store 跟随角色更新。
 * 无需手动重建菜单，修改角色或权限模式即可。
 */
export function setupAccess(router: Router): void {
  const accessStore = useAccessStore();
  const userStore = useUserStore();
  const { projectSetting } = useSettingStore();

  watch(() => accessStore.pages, (pages) => {
    removeAccessRoutes.forEach(remove => remove());
    removeAccessRoutes = createRoutes(pages).map(route => router.addRoute(LAYOUT_NAME, route));
  }, { flush: "sync" });

  watch([() => userStore.roles, () => projectSetting.permissionMode], () => {
    if (accessStore.isLoaded) {
      void loadAccess();
    }
  });
}

/**
 * The page to start with: the one of the user, the default one, or else the first one in the menu
 * 起始页面：优先使用用户自己的首页，其次是默认首页，最后是菜单中的第一个页面
 */
export function getHomePath(router: Router): string {
  const { userInfo } = useUserStore();
  const [firstMenu] = flattenMenu(useAccessStore().menus);
  return [userInfo?.homePageUrl, PageConstants.BASE_HOME]
    .find(path => path && !isPageNotFound(router, path)) ?? firstMenu?.path ?? PageConstants.BASE_HOME;
}

/**
 * Whether an address leads to the 404 page, for the current user at least
 * 判断某个地址是否会打开 404 页面（对当前用户而言）
 */
export function isPageNotFound(router: Router, path: string): boolean {
  return router.resolve(path).name === PAGE_NOT_FOUND_NAME;
}
