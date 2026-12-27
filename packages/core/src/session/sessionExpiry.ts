interface SessionExpiryOptions {
  /**
   * Whether somebody is logged in at the moment
   * 当前是否已登录
   */
  isLoggedIn: () => boolean;
  /**
   * Clears the login and goes to the login page
   * 清除登录信息并跳转到登录页
   */
  onExpired: () => void | Promise<void>;
}

/**
 * A page sends several requests at once, and all of them fail when the login ends. Only the first one may act.
 * 一个页面会同时发送多个请求，登录失效时它们会全部失败，只有第一个需要处理。
 */
export function createSessionExpiryHandler({ isLoggedIn, onExpired }: SessionExpiryOptions): () => Promise<void> {
  let isHandling = false;

  return async () => {
    if (isHandling || !isLoggedIn()) {
      return;
    }
    isHandling = true;
    try {
      await onExpired();
    } finally {
      isHandling = false;
    }
  };
}
