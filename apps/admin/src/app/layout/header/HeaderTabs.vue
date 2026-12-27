<script setup lang="ts">
import type { Tab } from "@celeris/core/tabs";
import { getNextTab, getRecentTabs } from "@celeris/core/tabs";
import { PageConstants } from "~/shared/constants";
import { useTabsStore } from "~/stores/tabs";
import HeaderTab from "./HeaderTab.vue";

const route = useRoute();
const router = useRouter();
const tabsStore = useTabsStore();
const { isWide } = useScreen();

const recentTabs = computed(() => getRecentTabs(tabsStore.tabs, tabsStore.pinnedTabs, isWide.value ? 8 : 5));

async function handleClose(tab: Tab) {
  // Leave the page before its tab goes away
  // 先离开页面，再关闭标签页
  if (tab.fullPath === route.fullPath) {
    await router.push(getNextTab(tabsStore.tabs, tabsStore.pinnedTabs, tab.fullPath)?.fullPath ?? PageConstants.ROOT);
  }
  tabsStore.closeTab(tab);
}
</script>

<template>
  <div class="flex h-full items-center gap-1 overflow-x-auto px-1 [scrollbar-width:none]">
    <TransitionGroup name="fade">
      <HeaderTab
        v-for="tab of recentTabs"
        :key="tab.fullPath"
        :tab="tab"
        :is-active="tab.fullPath === route.fullPath"
        @toggle-pin="tabsStore.pin(tab)"
        @close="handleClose(tab)"
      />
    </TransitionGroup>
    <span v-if="recentTabs.length && tabsStore.pinnedTabs.length" class="mx-2 h-4 w-px shrink-0 bg-input" aria-hidden="true" />
    <TransitionGroup name="fade">
      <HeaderTab
        v-for="tab of tabsStore.pinnedTabs"
        :key="tab.fullPath"
        :tab="tab"
        :is-active="tab.fullPath === route.fullPath"
        is-pinned
        @toggle-pin="tabsStore.unpin(tab)"
      />
    </TransitionGroup>
  </div>
</template>
