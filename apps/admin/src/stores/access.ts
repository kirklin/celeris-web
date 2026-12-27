import type { MenuItem } from "@celeris/core/menu";
import type { AppPage } from "~/shared/pages";
import { hasPermission as checkPermission, PermissionModeConstants, resolveAccess } from "@celeris/core/permission";
import { defineStore } from "pinia";
import { api } from "~/shared/api";
import { DEFAULT_PROJECT_SETTING } from "./defaultSetting";
import { useSettingStore } from "./setting";
import { useUserStore } from "./user";

/**
 * What the current user may see. The rules are in `@celeris/core/permission`, the routes follow `pages`.
 * 当前用户可以访问的内容。规则见 `@celeris/core/permission`，路由根据 `pages` 生成。
 */
export const useAccessStore = defineStore("APP_ACCESS_STORE", () => {
  const { projectSetting } = useSettingStore();
  const userStore = useUserStore();

  // 用户可以打开的页面
  // The pages the user may open
  const pages = shallowRef<AppPage[]>([]);

  // 用户看到的菜单
  // The menu the user sees
  const menus = shallowRef<MenuItem[]>([]);

  // 用户的权限码，仅用于后端权限模式
  // The permission codes of the user, only used by the backend mode
  const permissionCodes = ref<string[]>([]);

  // 是否已计算过权限，页面刷新或退出登录后需要重新计算
  // Whether the access was worked out, which has to happen again after a reload or a logout
  const isLoaded = ref(false);

  let latestLoad = 0;

  /**
   * Work out the pages and the menu of the user
   * 计算用户可以访问的页面和菜单
   *
   * @param allPages Every page of the app 应用的所有页面
   * @param staticMenus The menu for the role mode 角色权限模式下使用的菜单
   */
  async function loadAccess(allPages: AppPage[], staticMenus: MenuItem[]): Promise<void> {
    const currentLoad = ++latestLoad;
    const mode = projectSetting.permissionMode;
    const isBackendMode = mode === PermissionModeConstants.BACKEND;
    // The request layer has already shown the error, the user is left without pages
    // 请求层已提示错误，此时用户没有可访问的页面
    const [codes, sourcePages] = isBackendMode
      ? await Promise.all([api.fetchPermissionCodes(), api.fetchPages()]).catch((): [string[], AppPage[]] => [[], []])
      : [[], allPages];

    // Roles were switched again in the meantime, the later one wins
    // 等待期间角色又发生了变化，以最后一次为准
    if (currentLoad !== latestLoad) {
      return;
    }
    const access = resolveAccess<AppPage>({ mode, pages: sourcePages, roles: userStore.roles, menus: staticMenus });
    permissionCodes.value = codes;
    pages.value = access.pages;
    menus.value = access.menus;
    isLoaded.value = true;
  }

  /**
   * Determine whether the user has one of the given roles or permission codes, depending on the permission mode
   * 判断用户是否拥有给定角色或权限码中的任意一项，具体取决于权限模式
   */
  function hasPermission(required?: string | string[]): boolean {
    return checkPermission(required, { mode: projectSetting.permissionMode, roles: userStore.roles, codes: permissionCodes.value });
  }

  // 清空权限状态
  // Clear permission state
  function resetAccessState() {
    latestLoad++;
    pages.value = [];
    menus.value = [];
    permissionCodes.value = [];
    isLoaded.value = false;
    // The next account may have no page in the mode this one switched to
    // 下一个账号在当前切换到的模式下可能没有可访问的页面
    projectSetting.permissionMode = DEFAULT_PROJECT_SETTING.permissionMode;
  }

  return { pages, menus, permissionCodes, isLoaded, loadAccess, hasPermission, resetAccessState };
});
