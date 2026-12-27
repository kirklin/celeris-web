<script setup lang="ts">
import { useSettingStore } from "~/stores/setting";
import AppContent from "./AppContent.vue";
import AppHeader from "./header/AppHeader.vue";
import SearchDialog from "./search/SearchDialog.vue";
import AppSidebar from "./sidebar/AppSidebar.vue";
import { useSidebar } from "./sidebar/useSidebar";

const { projectSetting } = useSettingStore();
const { isMobile } = useScreen();
const { isMobileMenuOpen } = useSidebar();
const route = useRoute();

watch(() => route.fullPath, () => {
  isMobileMenuOpen.value = false;
});
</script>

<template>
  <!-- The menu and the header lie on the frame, the page is the one panel set into it -->
  <!-- 菜单和顶栏直接放在底框上，页面是嵌在其中的唯一面板 -->
  <div class="flex h-full bg-frame">
    <template v-if="!projectSetting.shouldShowFullContent">
      <NDrawer v-if="isMobile" v-model:show="isMobileMenuOpen" placement="left" :width="240">
        <AppSidebar class="bg-frame" />
      </NDrawer>
      <AppSidebar v-else :is-collapsed="projectSetting.isMenuCollapsed" />
    </template>

    <div class="flex min-w-0 flex-1 flex-col" :class="{ 'pt-2 md:pl-2': projectSetting.shouldShowFullContent }">
      <AppHeader v-if="!projectSetting.shouldShowFullContent" />
      <main class="min-h-0 flex-1 px-2 pb-2 md:pl-0">
        <div class="h-full overflow-hidden rounded-xl bg-panel">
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
