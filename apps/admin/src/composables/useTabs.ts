import type { RouteLocationNormalized, Router } from "vue-router";

import type { Tab } from "~/store/modules/tabs";
import { PageConstants } from "@celeris/constants";
import { unref } from "vue";
import { useRouter } from "vue-router";
import { useTabsStore } from "~/store/modules/tabs";

export function useTabs(_router?: Router) {
  const tabStore = useTabsStore();
  const router = _router || useRouter();

  const { currentRoute } = router;

  function getCurrentTab() {
    const route = unref(currentRoute);
    return tabStore.getTabsList.find(item => item.fullPath === route.fullPath)!;
  }

  /**
   * Close a tab, moving to the most recent remaining one when it is the current page
   * 关闭标签页；关闭的是当前页面时，跳转到剩余标签中最近的一个
   */
  async function closeTab(tab: Tab) {
    if (unref(currentRoute).fullPath === tab.fullPath) {
      const next = [...tabStore.getTabsList, ...tabStore.getPinnedTabsList].find(item => item.fullPath !== tab.fullPath);
      const failure = await router.push(next?.fullPath ?? PageConstants.BASE_HOME);
      if (failure) {
        return;
      }
    }
    tabStore.closeTab(tab);
  }

  return {
    getTabsList: () => tabStore.getTabsList,
    getPinnedTabsList: () => tabStore.getPinnedTabsList,
    getLimitTabsList: () => tabStore.getLimitTabsList,
    closeTab,
    unpinTab: (tab: Tab) => tabStore.unpinTab(tab),
    addTab: (route: RouteLocationNormalized) => tabStore.addTab(route),
    pinnedTab: (tab: Tab) => tabStore.pinnedTab(tab),
    getCurrentTab,
  };
}
