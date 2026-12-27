const RELOADED_AT_KEY = "PRELOAD_ERROR__RELOADED_AT";

/**
 * After a new deployment the old chunks are gone. Reload once to pick up the new ones.
 * 重新部署后旧的分块文件已不存在，刷新一次以加载新文件。
 */
export function setupErrorReload(): void {
  window.addEventListener("vite:preloadError", (event) => {
    if (Date.now() - Number(sessionStorage.getItem(RELOADED_AT_KEY)) > 10_000) {
      event.preventDefault();
      sessionStorage.setItem(RELOADED_AT_KEY, String(Date.now()));
      location.reload();
    }
  });
}
