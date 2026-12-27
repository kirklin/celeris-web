<script setup lang="ts">
import SearchButton from "~/app/layout/search/SearchButton.vue";
import { useSettingStore } from "~/stores/setting";
import SidebarMenu from "./SidebarMenu.vue";
import { useSidebar } from "./useSidebar";

defineProps<{
  isCollapsed?: boolean;
}>();

const { t } = useI18n();
const { projectSetting } = useSettingStore();
const { isMobile } = useScreen();
const { toggleMenu } = useSidebar();
</script>

<template>
  <aside class="flex h-full shrink-0 flex-col overflow-hidden transition-[width] duration-200" :class="isCollapsed ? 'w-14' : 'w-56'">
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
    <!-- In the same place whether the menu is collapsed or not. 菜单展开和收起时，按钮位置不变 -->
    <div v-if="!isMobile" class="shrink-0 px-3 py-2">
      <CAIconButton :label="t('layout.toggleMenu')" icon="icon-[ca--sidebar]" placement="right" @click="toggleMenu" />
    </div>
  </aside>
</template>
