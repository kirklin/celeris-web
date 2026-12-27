<script setup lang="ts">
import SearchButton from "~/app/layout/search/SearchButton.vue";
import SettingDrawer from "~/app/layout/setting/SettingDrawer.vue";
import { useSidebar } from "~/app/layout/sidebar/useSidebar";
import { useSettingStore } from "~/stores/setting";
import HeaderBreadcrumb from "./HeaderBreadcrumb.vue";
import HeaderTabs from "./HeaderTabs.vue";
import LocaleSwitcher from "./LocaleSwitcher.vue";
import UserMenu from "./UserMenu.vue";

const { t } = useI18n();
const { projectSetting } = useSettingStore();
const { isMobile } = useScreen();
const { toggleMenu } = useSidebar();
const { isFullscreen, toggle: toggleFullScreen, isSupported } = useFullscreen();
const isWideEnoughForTabs = useMediaQuery("(min-width: 1280px)");

// The tabs name the current page as well, so the breadcrumb is there where they are not
// 标签页同样会显示当前页面的名称，因此只在没有标签页时显示面包屑
const shouldShowTabs = computed(() => projectSetting.shouldShowTabs && isWideEnoughForTabs.value);
</script>

<template>
  <header class="flex h-14 shrink-0 items-center gap-1 pr-3 pl-2 md:pl-0">
    <CAIconButton
      :label="t('layout.toggleMenu')"
      :icon="isMobile ? 'icon-[tabler--menu-2]' : 'icon-[tabler--layout-sidebar]'"
      @click="toggleMenu"
    />
    <HeaderTabs v-if="shouldShowTabs" class="min-w-0 flex-1" />
    <HeaderBreadcrumb v-else-if="projectSetting.shouldShowBreadcrumb" class="min-w-0 flex-1" />
    <div v-else class="flex-1" />

    <SearchButton v-if="projectSetting.shouldShowSearch && isMobile" is-compact />
    <CAIconButton
      v-if="projectSetting.shouldShowFullScreen && isSupported && !isMobile"
      :label="t('layout.toggleFullScreen')"
      :icon="isFullscreen ? 'icon-[tabler--minimize]' : 'icon-[tabler--maximize]'"
      @click="toggleFullScreen"
    />
    <LocaleSwitcher />
    <SettingDrawer v-if="projectSetting.shouldShowSettingButton" />
    <UserMenu class="ml-2" />
  </header>
</template>
