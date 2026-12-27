<script setup lang="ts">
import { useSettingStore } from "~/stores/setting";

const { t } = useI18n();
const { projectSetting } = useSettingStore();
// Read once: the route changes before this page has left the screen
// 只读取一次：路由变化时本页面仍在显示
const { iframeLink, title = "" } = useRoute().meta;
const isLoading = ref(true);
</script>

<template>
  <div class="h-full bg-panel" data-surface="panel">
    <NEmpty v-if="!iframeLink || !projectSetting.canEmbedIFramePage" :description="t('layout.cannotEmbed')" class="h-full justify-center" />
    <NSpin v-else :show="isLoading" class="h-full" content-class="h-full">
      <iframe :src="iframeLink" :title="t(title)" class="size-full bg-white" @load="isLoading = false" />
    </NSpin>
  </div>
</template>
