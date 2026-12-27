import type { Router } from "vue-router";
import { i18n } from "~/app/setup/i18n";
import { globSetting } from "~/shared/api";
import { useTabsStore } from "~/stores/tabs";

/**
 * Creates a page guard that opens a tab for every page and writes its title into the browser tab
 * 创建一个页面守卫，为每个页面打开标签页，并将标题写入浏览器标签
 * @param router - 路由对象。
 */
export function createPageGuard(router: Router): void {
  const tabsStore = useTabsStore();
  const { t, locale } = i18n.global;

  router.afterEach(({ name, fullPath, meta }, _from, failure) => {
    // A cancelled navigation (an external link, for example) must not open a tab
    // 被取消的导航（例如外部链接）不应打开标签页
    if (failure || !name || !meta.title || meta.shouldHideInTabs) {
      return;
    }
    tabsStore.addTab({ name: String(name), fullPath, title: meta.title });
  });

  // The title follows the page and the language
  // 标题跟随页面和语言变化
  watch([router.currentRoute, locale], ([{ meta }]) => {
    document.title = meta.title ? `${t(meta.title)} - ${globSetting.APP_TITLE}` : globSetting.APP_TITLE;
  });
}
