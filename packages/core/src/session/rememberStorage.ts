export interface RememberStorage {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  setShouldRemember: (shouldRemember: boolean) => void;
}

/**
 * Where a login is kept: localStorage when the user asked to be remembered, sessionStorage otherwise.
 * It has the shape of a browser storage, so any persistence plugin can use it.
 * 登录信息的存放位置：勾选“记住我”时使用 localStorage，否则使用 sessionStorage。
 * 它与浏览器存储的结构一致，可以直接传给持久化插件。
 */
export function createRememberStorage(): RememberStorage {
  let shouldRemember = true;

  return {
    getItem(key) {
      const sessionValue = sessionStorage.getItem(key);
      // A reload has to keep the choice made at login
      // 刷新页面后，沿用登录时的选择
      shouldRemember = sessionValue === null;
      return sessionValue ?? localStorage.getItem(key);
    },
    setItem(key, value) {
      const [target, other] = shouldRemember ? [localStorage, sessionStorage] : [sessionStorage, localStorage];
      target.setItem(key, value);
      other.removeItem(key);
    },
    /**
     * Whether the login survives closing the browser
     * 关闭浏览器后是否保持登录
     */
    setShouldRemember(value) {
      shouldRemember = value;
    },
  };
}
