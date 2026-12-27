<script setup lang="ts">
import { globSetting } from "~/shared/api";

defineProps<{
  // Whether to show the picture only
  // 是否只显示图形
  isCompact?: boolean;
}>();
</script>

<template>
  <div class="flex items-center gap-2 overflow-hidden">
    <!-- Drawn here instead of loaded as a picture, so that it follows the theme colour -->
    <!-- 直接绘制而不使用图片，颜色才能跟随主题 -->
    <svg viewBox="0 0 64 64" class="size-7 shrink-0" :role="isCompact ? 'img' : undefined" :aria-label="isCompact ? globSetting.APP_TITLE : undefined" :aria-hidden="!isCompact">
      <rect width="64" height="64" rx="15" class="fill-primary" />
      <path d="M26.38 16.51A2.6 2.6 0 0 1 28.87 14.66L49.28 14.66A2.6 2.6 0 0 1 51.77 18.01L50.47 22.33A2.6 2.6 0 0 1 47.98 24.18L27.57 24.18A2.6 2.6 0 0 1 25.08 20.83ZM15.13 29.09A2.6 2.6 0 0 1 17.62 27.24L29.19 27.24A2.6 2.6 0 0 1 31.68 30.59L30.38 34.91A2.6 2.6 0 0 1 27.89 36.76L16.32 36.76A2.6 2.6 0 0 1 13.83 33.41ZM18.83 41.67A2.6 2.6 0 0 1 21.32 39.82L35.61 39.82A2.6 2.6 0 0 1 38.1 43.17L36.81 47.49A2.6 2.6 0 0 1 34.32 49.34L20.03 49.34A2.6 2.6 0 0 1 17.54 45.99Z" class="fill-primary-foreground" />
    </svg>
    <span v-if="!isCompact" class="truncate text-lg font-medium">{{ globSetting.APP_TITLE }}</span>
  </div>
</template>
