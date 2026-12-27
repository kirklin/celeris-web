import type { RouteLocationNormalized, RouteRecordName } from "vue-router";
import { PageConstants } from "@celeris/constants";
import { isGreaterOrEqual2xl } from "@celeris/hooks";
import { uniqBy } from "@celeris/utils";
import { defineStore } from "pinia";
import { PAGE_NOT_FOUND_ROUTE, REDIRECT_ROUTE } from "~/router/routes/basic";
import { APP_TABS_STORE_ID } from "../constants";

interface AppTabsState {
  tabs: Tab[];
  pinnedTabs: Tab[];
}
export interface Tab {
  name: RouteRecordName;
  fullPath: string;
  title: string;
}
export const useTabsStore = defineStore(APP_TABS_STORE_ID, {
  persist: [{
    pick: ["pinnedTabs"],
    storage: localStorage,
  }, {
    pick: ["tabs"],
    storage: sessionStorage,
  }],
  state: (): AppTabsState => ({
    tabs: [],
    pinnedTabs: [],
  }),
  getters: {
    getTabsList(state): Tab[] {
      return state.tabs;
    },
    getLimitTabsList(state): Tab[] {
      const recentTabs = state.tabs.filter(tab => !state.pinnedTabs.some(pinned => pinned.fullPath === tab.fullPath));
      return recentTabs.slice(0, isGreaterOrEqual2xl.value ? 3 : 1).reverse();
    },
    getPinnedTabsList(state): Tab[] {
      return state.pinnedTabs;
    },
  },
  actions: {
    addTab(route: RouteLocationNormalized) {
      const { path, name, meta } = route;
      if (!name || meta.shouldHideInTabs || path === PageConstants.ERROR_PAGE || path === PageConstants.BASE_LOGIN || [REDIRECT_ROUTE.name, PAGE_NOT_FOUND_ROUTE.name].includes(name)) {
        return;
      }
      const title = meta?.title as string || name.toString().split("-").at(-1);
      if (title) {
        const newTab: Tab = { name, fullPath: route.fullPath, title };
        this.tabs = uniqBy([newTab, ...this.tabs], "fullPath");
      }
    },
    closeTab(tab: Tab) {
      this.tabs = this.tabs.filter(currentTab => currentTab.fullPath !== tab.fullPath);
    },
    // Back to the recent tabs, the page itself stays open
    // 回到最近标签中，页面本身不会关闭
    unpinTab(tab: Tab) {
      this.pinnedTabs = this.pinnedTabs.filter(currentTab => currentTab.fullPath !== tab.fullPath);
    },
    pinnedTab(tab: Tab) {
      const isPresent = this.pinnedTabs.some(pinnedTab => pinnedTab.fullPath === tab.fullPath);
      if (!isPresent) {
        this.pinnedTabs = [tab, ...this.pinnedTabs];
      }
      return true;
    },
    resetTabsState() {
      this.tabs = [];
      this.pinnedTabs = [];
    },
  },
});

// Need to be used outside the setup
export function useTabsStoreWithOut() {
  return useTabsStore(store);
}
