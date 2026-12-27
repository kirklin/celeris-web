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
  <PageContainer>
    <header class="flex items-center gap-1">
      <RouterLink :to="{ name: backTo }" class="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-hover" :aria-label="t('examples.title')">
        <CAIcon icon="icon-[ca--chevron-left]" />
      </RouterLink>
      <h1 class="text-lg font-medium">
        {{ t(title) }}
      </h1>
    </header>
    <slot />
  </PageContainer>
</template>
