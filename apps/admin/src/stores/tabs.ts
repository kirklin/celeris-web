import type { Tab } from "@celeris/core/tabs";
import { openTab, pinTab, removeTab } from "@celeris/core/tabs";
import { defineStore } from "pinia";

/**
 * The open pages. The rules are in `@celeris/core/tabs`.
 * 已打开的页面，规则见 `@celeris/core/tabs`。
 */
export const useTabsStore = defineStore("APP_TABS_STORE", () => {
  // 最近打开的标签页，最近使用的排在最前
  // The tabs opened recently, the latest one first
  const tabs = ref<Tab[]>([]);

  // 固定的标签页，关闭浏览器后仍会保留
  // The pinned tabs, which survive closing the browser
  const pinnedTabs = ref<Tab[]>([]);

  function addTab(tab: Tab) {
    tabs.value = openTab(tabs.value, tab);
  }

  function closeTab({ fullPath }: Tab) {
    tabs.value = removeTab(tabs.value, fullPath);
  }

  function pin(tab: Tab) {
    pinnedTabs.value = pinTab(pinnedTabs.value, tab);
  }

  // Back to the recent tabs, the page itself stays open
  // 回到最近标签中，页面本身不会关闭
  function unpin({ fullPath }: Tab) {
    pinnedTabs.value = removeTab(pinnedTabs.value, fullPath);
  }

  function resetTabsState() {
    tabs.value = [];
    pinnedTabs.value = [];
  }

  return { tabs, pinnedTabs, addTab, closeTab, pin, unpin, resetTabsState };
}, {
  persist: [
    { pick: ["pinnedTabs"], storage: localStorage },
    { pick: ["tabs"], storage: sessionStorage },
  ],
});
