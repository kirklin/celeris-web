import type { LoginParams, Role, UserInfo } from "@celeris/api/model";
import { createRememberStorage } from "@celeris/core/session";
import { getErrorMessage } from "@celeris/core/utils";
import { field, logger } from "@kirklin/logger";
import { defineStore } from "pinia";
import { api } from "~/shared/api";

const loginStorage = createRememberStorage();

/**
 * Who is logged in. This store never changes the page, whoever calls it decides where to go next.
 * 当前登录的用户。本 store 不负责跳转页面，由调用方决定接下来去哪里。
 */
export const useUserStore = defineStore("APP_USER_STORE", () => {
  // User's token obtained after logging in
  // 用户登录后获取的 Token 令牌
  const token = ref<string>();

  // User information, may be null
  // 用户信息，可能为空
  const userInfo = ref<UserInfo | null>(null);

  // List of roles for the user
  // 用户的角色列表
  const roles = ref<Role[]>([]);

  // Whether the user was fetched since the page was loaded. Not persisted, so roles are fetched again after every reload
  // 页面加载后是否已获取用户信息。不会持久化，因此每次刷新页面都会重新获取角色
  const isUserFetched = ref(false);

  /**
   * Log in and fetch the user
   * 登录并获取用户信息
   *
   * @param params The username and the password 用户名和密码
   * @param shouldRemember Whether to stay logged in after the browser is closed 关闭浏览器后是否保持登录
   */
  async function login(params: LoginParams, shouldRemember: boolean): Promise<UserInfo> {
    const result = await api.login(params);
    loginStorage.setShouldRemember(shouldRemember);
    token.value = result.token;
    try {
      return await fetchUserInfo();
    } catch (error) {
      // Without the user nothing works, so this counts as a failed login
      // 获取不到用户信息就无法使用，视为登录失败
      resetUserState();
      throw error;
    }
  }

  /**
   * Fetch the user the token belongs to
   * 获取当前令牌对应的用户信息
   */
  async function fetchUserInfo(): Promise<UserInfo> {
    const user = await api.fetchUserInfo();
    userInfo.value = user;
    roles.value = user.roles;
    isUserFetched.value = true;
    return user;
  }

  /**
   * Log out. The server may be out of reach, the user is logged out here in any case.
   * 退出登录。即使无法连接服务器，本地也会退出。
   */
  async function logout(): Promise<void> {
    if (token.value) {
      try {
        await api.logout();
      } catch (error) {
        logger.error("logout error", field("error", getErrorMessage(error)));
      }
    }
    resetUserState();
  }

  // 重置用户信息
  // Reset user information
  function resetUserState() {
    token.value = undefined;
    userInfo.value = null;
    roles.value = [];
    isUserFetched.value = false;
  }

  return { token, userInfo, roles, isUserFetched, login, fetchUserInfo, logout, resetUserState };
}, {
  persist: { pick: ["token", "userInfo", "roles"], storage: loginStorage },
});
