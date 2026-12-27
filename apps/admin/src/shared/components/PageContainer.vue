<script setup lang="ts">
const { hasBackTop = true } = defineProps<{
  // Whether to offer a way back to the top on long pages
  // 页面较长时是否显示返回顶部按钮
  hasBackTop?: boolean;
}>();
</script>

<template>
  <!-- A real element around it, because pages are animated. 最外层是真实元素，页面切换动画需要 -->
  <div class="h-full">
    <NScrollbar class="h-full">
      <div class="flex flex-col gap-3 p-3 md:gap-4 md:p-4">
        <slot />
      </div>
      <NBackTop v-if="hasBackTop" :right="24" :bottom="24" />
    </NScrollbar>
  </div>
</template>
