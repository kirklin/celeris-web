import type { RoleConstants } from "@celeris/constants";
import type { MessageMode } from "@celeris/request";
import type { UserInfo } from "@celeris/types";
import type { LoginParams } from "~/apis/internal/auth";
import { PageConstants, PermissionCacheTypeConstants } from "@celeris/constants";
import { field, getErrorMessage, logger } from "@celeris/utils";
import { defineStore } from "pinia";
import { loginApi, logoutApi, userInfoApi } from "~/apis/internal/auth";
import { router } from "~/router";
import { PAGE_NOT_FOUND_ROUTE } from "~/router/routes/basic";
import { createLoginLocation, getLoginRedirect, isPageNotFound } from "~/router/utils";
import { DEFAULT_PROJECT_SETTING } from "~/setting/projectSetting";
import { usePermissionStore } from "~/store/modules/permission";
import { loginStorage, setShouldRememberLogin } from "~/store/plugin/loginStorage";
import { APP_USER_STORE_ID } from "../constants";

interface UserState {
  // Whether the user should be logged in
  // 用户是否应该已登录
  shouldLoggedIn: boolean;

  // User information, may be null
  // 用户信息，可能为空
  userInfo: UserInfo | null;

  // User's token obtained after logging in
  // 用户登录后获取的 Token 令牌
  token?: string;

  // User's refresh token obtained after logging in
  // 用户登录后获取的刷新 Token
  refreshToken?: string;

  // List of roles for the user
  // 用户的角色列表
  roleList: RoleConstants[];

  // Whether the password has expired, optional
  // 密码是否已过期，可选
  shouldPasswordExpired?: boolean;

  // Last time user information was updated, optional
  // 用户信息最后更新时间，可选
  updatedAt?: Date | number;
}

export const useUserStore = defineStore(APP_USER_STORE_ID, {
  persist: {
    pick: ["userInfo", "token", "refreshToken", "roleList"],
    storage: DEFAULT_PROJECT_SETTING.permissionCacheType === PermissionCacheTypeConstants.LOCAL_STORAGE ? loginStorage : sessionStorage,
  },
  state: (): UserState => ({
    // Whether the user should be logged in
    // 用户是否应该已登录
    shouldLoggedIn: false,

    // User information, may be null
    // 用户信息，可能为空
    userInfo: null,

    // User's token obtained after logging in
    // 用户登录后获取的 Token 令牌
    token: undefined,

    // User's refresh token obtained after logging in
    // 用户登录后获取的刷新 Token
    refreshToken: undefined,

    // List of roles for the user
    // 用户的角色列表
    roleList: [],

    // Whether the password has expired, optional
    // 密码是否已过期，可选
    shouldPasswordExpired: undefined,

    // Last time user information was updated, optional
    // 用户信息最后更新时间，可选
    updatedAt: undefined,
  }),
  getters: {
    // Whether the user should be logged in
    // 用户是否应该已登录
    getShouldLoggedIn(state): boolean {
      return state.shouldLoggedIn;
    },
    // Get user information
    // 获取用户信息
    getUserInfo(state): UserInfo | null {
      return state.userInfo;
    },
    // Get user token
    // 获取用户 Token
    getToken(state): string | undefined {
      return state.token;
    },
    // Get user refresh token
    // 获取用户刷新 Token
    getRefreshToken(state): string | undefined {
      return state.refreshToken;
    },
    // Get user role list
    // 获取用户角色列表
    getRoleList(state): RoleConstants[] {
      return state.roleList;
    },
    // Get whether the password has expired
    // 获取密码是否已过期
    getShouldPasswordExpired(state): boolean | undefined {
      return state.shouldPasswordExpired;
    },
    // Get the last time user information was updated
    // 获取用户信息最后更新时间
    getUpdatedAt(state): Date | number | undefined {
      return state.updatedAt;
    },
  },
  actions: {
    // Set whether the user should be logged in
    // 设置用户是否应该已登录
    setShouldLoggedIn(shouldLoggedIn: boolean) {
      this.shouldLoggedIn = shouldLoggedIn;
    },
    // Set user information
    // 设置用户信息
    setUserInfo(userInfo: UserInfo | null) {
      this.userInfo = userInfo;
      this.updatedAt = Date.now();
    },
    // Set user token
    // 设置用户 Token
    setToken(token: string | undefined) {
      this.token = token;
    },
    // Set user refresh token
    // 设置用户刷新 Token
    setRefreshToken(refreshToken: string) {
      this.refreshToken = refreshToken;
    },
    // Set user role list
    // 设置用户角色列表
    setRoleList(roleList: RoleConstants[]) {
      this.roleList = roleList;
    },
    // Set whether the password has expired
    // 设置密码是否已过期
    setShouldPasswordExpired(shouldPasswordExpired: boolean) {
      this.shouldPasswordExpired = shouldPasswordExpired;
    },
    // Set the last time user information was updated
    // 设置用户信息最后更新时间
    setUpdatedAt(updatedAt: Date | number) {
      this.updatedAt = updatedAt;
    },

    // 重置用户信息
    // Reset user information
    resetUserState() {
      this.shouldLoggedIn = false;
      this.userInfo = null;
      this.token = undefined;
      this.refreshToken = undefined;
      this.roleList = [];
      this.shouldPasswordExpired = undefined;
      this.updatedAt = undefined;
    },

    /**
     * Logs the user in and retrieves their information.
     * 登录用户并获取其信息。
     * @param {object} payload - Login parameters and options.
     * @param {string} payload.username - The username of the user.
     * @param {string} payload.password - The password of the user.
     * @param {boolean} payload.remember - Whether to stay logged in after the browser is closed. 关闭浏览器后是否保持登录
     * @param {boolean} [payload.redirectToHome] - Whether to redirect to the home page after login. 登录后是否重定向到首页
     * @param {MessageMode} [payload.errorMessageMode] - The error message display mode.
     * @returns {Promise<UserInfo|null>} The user's information or null if there was an error.
     */
    async login(payload: LoginParams & {
      remember: boolean;
      redirectToHome?: boolean;
      errorMessageMode?: MessageMode;
    }) {
      try {
        const { errorMessageMode, redirectToHome = true, remember, ...loginParams } = payload;
        const { token } = await loginApi(loginParams, errorMessageMode);
        setShouldRememberLogin(remember);
        this.setToken(token);
        return this.performAfterLoginAction(redirectToHome);
      } catch (error) {
        return Promise.reject(error);
      }
    },
    async performAfterLoginAction(redirectToHome = true) {
      if (!this.getToken) {
        return null;
      }
      this.setShouldLoggedIn(true);
      const userInfo = await this.getUserInfoAction();
      const shouldPasswordExpired = this.shouldPasswordExpired;
      if (shouldPasswordExpired) {
        this.setShouldPasswordExpired(false);
      } else {
        const permissionStore = usePermissionStore();
        if (!permissionStore.shouldAddRouteDynamically) {
          const routes = await permissionStore.buildRoutesAction();
          routes.forEach((route) => {
            router.addRoute(route);
          });
          router.addRoute(PAGE_NOT_FOUND_ROUTE);
          permissionStore.setShouldAddRouteDynamically(true);
        }
        if (redirectToHome) {
          const home = userInfo?.homePageUrl || PageConstants.BASE_HOME;
          const redirect = getLoginRedirect(router.currentRoute.value);
          // The page asked for may be out of reach for the account that logged in
          // 登录的账号可能无权访问之前的页面
          await router.replace(redirect && !isPageNotFound(router.resolve(redirect)) ? redirect : home);
        }
      }
      return userInfo;
    },
    /**
     * Retrieves the user's information.
     * 获取用户信息。
     * @returns {Promise<UserInfo|null>} The user's information or null if there was an error.
     */
    async getUserInfoAction(): Promise<UserInfo | null> {
      if (!this.getToken) {
        return null;
      }
      const userInfo = await userInfoApi();
      const { roles = [] } = userInfo;
      this.setRoleList(roles);
      this.setUserInfo(userInfo);
      return userInfo;
    },

    /**
     * Logs the user out and resets the user's state.
     * 登出用户并重置用户状态。
     * @param {boolean} [redirectToLogin] - Whether to redirect to the login page after logout.
     */
    async logout(redirectToLogin = true) {
      if (this.getToken) {
        try {
          await logoutApi();
        } catch (error: any) {
          logger.error("logout error", field("error", getErrorMessage(error)));
        }
      }
      this.resetUserState();
      if (redirectToLogin) {
        await router.push(PageConstants.BASE_LOGIN);
      }
    },

    /**
     * The server no longer accepts the token: log in again, then come back to the current page.
     * 服务器不再接受当前令牌：重新登录后回到当前页面。
     */
    async handleSessionExpired() {
      if (!this.getToken) {
        return;
      }
      this.resetUserState();
      const { matched, fullPath } = router.currentRoute.value;
      // During the first navigation nothing is matched yet, and the permission guard redirects by itself
      // 首次导航时还没有匹配的路由，由权限守卫负责跳转
      if (matched.length) {
        await router.push(createLoginLocation(fullPath));
      }
    },
  },
});

// Need to be used outside the setup
// 需要在设置之外使用
export function useUserStoreWithOut() {
  return useUserStore(store);
}
