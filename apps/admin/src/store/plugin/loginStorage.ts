import type { StorageLike } from "pinia-plugin-persistedstate";

let shouldRemember = true;

/**
 * Whether the login survives closing the browser
 * 关闭浏览器后是否保持登录
 */
export function setShouldRememberLogin(remember: boolean) {
  shouldRemember = remember;
}

/**
 * localStorage when the user asked to be remembered, sessionStorage otherwise
 * 勾选“记住我”时使用 localStorage，否则使用 sessionStorage
 */
export const loginStorage: StorageLike = {
  getItem(key) {
    const sessionValue = sessionStorage.getItem(key);
    shouldRemember = sessionValue === null;
    return sessionValue ?? localStorage.getItem(key);
  },
  setItem(key, value) {
    const [target, other] = shouldRemember ? [localStorage, sessionStorage] : [sessionStorage, localStorage];
    target.setItem(key, value);
    other.removeItem(key);
  },
};
