<script setup lang="ts">
import SearchButton from "~/app/layout/search/SearchButton.vue";
import SettingDrawer from "~/app/layout/setting/SettingDrawer.vue";
import { useSidebar } from "~/app/layout/sidebar/useSidebar";
import { useSettingStore } from "~/stores/setting";
import HeaderBreadcrumb from "./HeaderBreadcrumb.vue";
import HeaderTabs from "./HeaderTabs.vue";
import LocaleSwitcher from "./LocaleSwitcher.vue";
import UserMenu from "./UserMenu.vue";
import { useTabStyle } from "./useTabStyle";

defineProps<{
  // The tabs name the current page as well, so the breadcrumb is there where they are not
  // 标签页同样会显示当前页面的名称，因此只在没有标签页时显示面包屑
  hasTabs: boolean;
}>();

const { t } = useI18n();
const { projectSetting } = useSettingStore();
const { isMobile } = useScreen();
const { toggleMenu } = useSidebar();
const tabStyle = useTabStyle();
const { isFullscreen, toggle: toggleFullScreen, isSupported } = useFullscreen();
</script>

<template>
  <!-- As high with either style, so that nothing moves when a page has a style of its own -->
  <!-- 两种样式的高度相同，页面单独设置样式时，切换页面不会移动 -->
  <header
    class="flex shrink-0 items-center gap-1 pr-3"
    :class="[hasTabs ? 'mr-2 h-11 overflow-hidden rounded-t-xl transition-colors' : 'h-14 pl-2 md:pl-0', { 'bg-canvas/50': hasTabs && tabStyle === 'connected' }]"
  >
    <CAIconButton v-if="isMobile" :label="t('layout.toggleMenu')" icon="icon-[ca--menu]" @click="toggleMenu" />
    <HeaderTabs v-if="hasTabs" class="min-w-0 flex-1" />
    <HeaderBreadcrumb v-else-if="projectSetting.shouldShowBreadcrumb" class="min-w-0 flex-1" />
    <div v-else class="flex-1" />

    <SearchButton v-if="projectSetting.shouldShowSearch && isMobile" is-compact />
    <CAIconButton
      v-if="projectSetting.shouldShowFullScreen && isSupported && !isMobile"
      :label="t('layout.toggleFullScreen')"
      :icon="isFullscreen ? 'icon-[ca--minimize]' : 'icon-[ca--maximize]'"
      @click="toggleFullScreen"
    />
    <LocaleSwitcher />
    <SettingDrawer v-if="projectSetting.shouldShowSettingButton" />
    <UserMenu class="ml-2" />
  </header>
</template>
