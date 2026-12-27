<script setup lang="ts">
defineProps<{
  title: string;
  // The name of the page the arrow before the title leads to
  // 标题前的箭头对应的页面名称
  backTo?: string;
}>();

const { t } = useI18n();
</script>

<template>
  <!-- One surface up to every edge, for a page about a single thing. Lines divide it instead of blocks -->
  <!-- 铺满整个页面，用于只展示一项内容的页面，以细线而不是区块划分 -->
  <div class="flex h-full flex-col bg-panel" data-surface="panel">
    <header class="shrink-0 border-b border-border">
      <div class="flex h-14 items-center gap-3 px-4 md:px-5">
        <RouterLink v-if="backTo" :to="{ name: backTo }" class="-mr-2 -ml-1.5 flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-hover" :aria-label="t('common.goBack')">
          <CAIcon icon="icon-[ca--chevron-left]" />
        </RouterLink>
        <h1 class="min-w-0 flex-1 truncate text-lg font-medium">
          {{ title }}
        </h1>
        <slot name="actions" />
      </div>
      <!-- One pixel lower, so that the bar below the active tab lies on the line -->
      <!-- 下移一像素，使选中标签下方的横条与分隔线重合 -->
      <div v-if="$slots.tabs" class="-mt-2 -mb-px px-4 md:px-5">
        <slot name="tabs" />
      </div>
    </header>
    <NScrollbar class="min-h-0 flex-1" content-class="flex flex-col gap-4 p-4 md:p-5">
      <slot />
    </NScrollbar>
  </div>
</template>
