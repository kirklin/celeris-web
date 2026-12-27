import type { Router } from "vue-router";
import { useFeedback } from "~/app/setup/feedback";
import { usePageLoading } from "~/app/setup/pageLoading";
import { useSettingStore } from "~/stores/setting";

/**
 * 创建一个进度守卫，首次打开页面时显示进度条和加载状态
 * Creates a guard that shows the progress bar and the loading state when a page is opened for the first time
 * @param router - 路由对象。
 */
export function createProgressGuard(router: Router): void {
  // Pages that were opened before are shown at once
  // 打开过的页面会立即显示，无需加载
  const loadedPages = new Set<string>();
  const { projectSetting } = useSettingStore();
  const { startPageLoading, finishPageLoading } = usePageLoading();
  // Created here and not in a guard: guards run in the context of the app, where Naive UI would look for its providers
  // 在此处创建，而不是在守卫中：守卫在应用的上下文中执行，Naive UI 会到错误的位置查找 provider
  const { loadingBar } = useFeedback();

  router.beforeEach((to) => {
    const { shouldEnable, shouldOpenPageLoading, shouldOpenProgress } = projectSetting.transitionSetting;
    if (!shouldEnable || loadedPages.has(to.path)) {
      return true;
    }
    shouldOpenProgress && loadingBar.start();
    shouldOpenPageLoading && startPageLoading();
    return true;
  });

  router.afterEach((to, _from, failure) => {
    projectSetting.transitionSetting.shouldOpenProgress && !loadedPages.has(to.path) && loadingBar.finish();
    finishPageLoading();
    if (!failure) {
      loadedPages.add(to.path);
    }
  });

  router.onError(() => {
    loadingBar.error();
    finishPageLoading();
  });
}
