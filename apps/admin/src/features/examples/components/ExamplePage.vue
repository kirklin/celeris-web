<script setup lang="ts">
const { backTo = "Examples" } = defineProps<{
  // The name of the page the arrow leads to
  // 返回箭头对应的页面名称
  backTo?: string;
}>();
const { t } = useI18n();
// Read once: the route changes before this page has left the screen
// 只读取一次：路由变化时本页面仍在显示
const { title = "" } = useRoute().meta;
</script>

<template>
  <PagePanel :title="t(title)" :back-to="backTo">
    <div class="flex flex-col gap-8">
      <slot />
    </div>
  </PagePanel>
</template>
