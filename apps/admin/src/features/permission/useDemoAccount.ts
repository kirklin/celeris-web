import type { Role } from "@celeris/api/model";
import { PermissionModeConstants } from "@celeris/core/permission";
import { useSettingStore } from "~/stores/setting";
import { useUserStore } from "~/stores/user";

/**
 * Switch the permission mode and the role, which is only for these demo pages.
 * The menu, the routes and the buttons follow by themselves, see `app/router/access.ts`.
 * 切换权限模式和角色，仅用于演示页面。
 * 菜单、路由和按钮会自动更新，见 `app/router/access.ts`。
 */
export function useDemoAccount() {
  const userStore = useUserStore();
  const { projectSetting } = useSettingStore();

  const isBackendMode = computed(() => projectSetting.permissionMode === PermissionModeConstants.BACKEND);

  async function setBackendMode(isBackend: boolean) {
    if (isBackend) {
      // The server only knows the account, not the role that was picked in the browser
      // 服务器只识别账号，无法得知在浏览器中选择的角色
      await switchAccount(userStore.roles[0]);
    }
    projectSetting.permissionMode = isBackend ? PermissionModeConstants.BACKEND : PermissionModeConstants.ROUTE_MAPPING;
  }

  async function switchRole(role: Role) {
    if (isBackendMode.value) {
      await switchAccount(role);
    } else {
      userStore.roles = [role];
    }
  }

  // In production another account means logging in again
  // 实际生产时，切换身份应当重新登录
  async function switchAccount(role: Role) {
    userStore.token = `${role}FakeToken`;
    await userStore.fetchUserInfo();
  }

  return { isBackendMode, setBackendMode, switchRole };
}
