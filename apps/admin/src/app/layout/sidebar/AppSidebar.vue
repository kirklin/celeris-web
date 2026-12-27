<script setup lang="ts">
import SearchButton from "~/app/layout/search/SearchButton.vue";
import { useSettingStore } from "~/stores/setting";
import SidebarMenu from "./SidebarMenu.vue";

defineProps<{
  isCollapsed?: boolean;
}>();

const { projectSetting } = useSettingStore();
const { isMobile } = useScreen();
</script>

<template>
  <aside class="flex h-full shrink-0 flex-col overflow-hidden transition-[width] duration-200" :class="isCollapsed ? 'w-14' : 'w-60'">
    <RouterLink v-if="projectSetting.shouldShowLogo" to="/" class="flex h-14 shrink-0 items-center px-3.5">
      <AppLogo :is-compact="isCollapsed" />
    </RouterLink>
    <!-- On a phone it is in the header, where it is always in reach. 手机上放在顶栏，随时可以使用 -->
    <div v-if="projectSetting.shouldShowSearch && !isMobile" class="shrink-0 px-2 pb-2" :class="{ 'pt-2': !projectSetting.shouldShowLogo }">
      <SearchButton :is-compact="isCollapsed" />
    </div>
    <NScrollbar class="min-h-0 flex-1">
      <SidebarMenu :is-collapsed="isCollapsed" />
    </NScrollbar>
  </aside>
</template>
