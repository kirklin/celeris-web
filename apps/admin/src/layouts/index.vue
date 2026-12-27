<script setup lang="ts">
import SearchDialog from "~/component/SearchDialog/src/SearchDialog.vue";
import { useAppSetting, useHeaderSetting, useMenuSetting, useResponsiveLayout } from "~/composables";
import SidebarLayout from "~/layouts/sidebar/index.vue";
import Content from "./content/index.vue";
import Footer from "./footer/index.vue";
import Header from "./header/index.vue";

defineOptions({
  name: "Layout",
});

const { getShouldShowFullContent, getShouldShowFooter } = useAppSetting();
const { getShouldShowHeader, getShouldShowSearch } = useHeaderSetting();
const { getCollapsed } = useMenuSetting();
const { isMobile, isMobileMenuOpen } = useResponsiveLayout();
const route = useRoute();

watch(() => route.fullPath, () => {
  isMobileMenuOpen.value = false;
});
</script>

<template>
  <NEl tag="div" class="flex flex-1 h-full w-full">
    <template v-if="!getShouldShowFullContent">
      <NDrawer v-if="isMobile" v-model:show="isMobileMenuOpen" placement="left" :width="240">
        <SidebarLayout />
      </NDrawer>
      <SidebarLayout v-else :collapsed="getCollapsed" class="shrink-0" />
    </template>
    <div class="flex flex-col flex-1 h-full min-w-0">
      <header v-if="!getShouldShowFullContent && getShouldShowHeader">
        <Header />
      </header>
      <div class="flex-1 min-h-0 px-2 pb-2 md:(pl-0 pr-5 pb-6)" :class="{ 'pt-2 md:(pt-5 pl-5)': getShouldShowFullContent }">
        <div class="h-full w-full rounded-2xl common-bg p-2 md:p-4 overflow-hidden">
          <Content />
        </div>
      </div>
      <footer v-if="!getShouldShowFullContent && getShouldShowFooter">
        <Footer />
      </footer>
    </div>
    <SearchDialog v-if="getShouldShowSearch" />
  </NEl>
</template>
