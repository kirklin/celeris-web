<script setup lang="ts">
import { useSettingStore } from "~/stores/setting";
import AppContent from "./AppContent.vue";
import AppHeader from "./header/AppHeader.vue";
import { useTabStyle } from "./header/useTabStyle";
import SearchDialog from "./search/SearchDialog.vue";
import AppSidebar from "./sidebar/AppSidebar.vue";
import { useSidebar } from "./sidebar/useSidebar";

const { projectSetting } = useSettingStore();
const { isMobile, isDesktop } = useScreen();
const { isMobileMenuOpen } = useSidebar();
const route = useRoute();
const tabStyle = useTabStyle();
const shouldShowTabs = computed(() => projectSetting.shouldShowTabs && isDesktop.value && !projectSetting.shouldShowFullContent);

watch(() => route.fullPath, () => {
  isMobileMenuOpen.value = false;
});
</script>

<template>
  <!-- The menu lies on the frame, the page is set into it. Connected tabs are set in with the page, floating ones lie on the frame -->
  <!-- 菜单直接放在底框上，页面嵌在其中。相连的标签页与页面嵌在一起，悬浮的标签页放在底框上 -->
  <div class="flex h-full bg-frame">
    <template v-if="!projectSetting.shouldShowFullContent">
      <NDrawer v-if="isMobile" v-model:show="isMobileMenuOpen" placement="left" :width="240">
        <AppSidebar class="w-full! bg-frame" />
      </NDrawer>
      <AppSidebar v-else :is-collapsed="projectSetting.isMenuCollapsed" />
    </template>

    <!-- A page that is one surface says so with data-surface, and a connected tab takes on its colour -->
    <!-- 铺满的页面以 data-surface 标明，相连的标签页会使用与其相同的颜色 -->
    <div
      class="flex min-w-0 flex-1 flex-col [--page:var(--canvas)] has-data-[surface=panel]:[--page:var(--panel)]"
      :class="{ 'pt-2': shouldShowTabs, 'pt-2 md:pl-2': projectSetting.shouldShowFullContent }"
    >
      <AppHeader v-if="!projectSetting.shouldShowFullContent" :has-tabs="shouldShowTabs" />
      <main class="min-h-0 flex-1 px-2 pb-2 md:pl-0">
        <div class="h-full overflow-hidden bg-(--page)" :class="shouldShowTabs && tabStyle === 'connected' ? 'rounded-b-xl' : 'rounded-xl'">
          <AppContent />
        </div>
      </main>
      <footer v-if="projectSetting.shouldShowFooter && !projectSetting.shouldShowFullContent" class="pb-2 text-center text-xs text-muted-foreground">
        Copyright © {{ new Date().getFullYear() }} Kirk Lin
      </footer>
    </div>

    <SearchDialog v-if="projectSetting.shouldShowSearch" />
  </div>
</template>
