<script setup lang="ts">
import { globSetting } from "~/shared/api";
import logoUrl from "~/shared/assets/logo.png";

defineProps<{
  // Whether to show the picture only
  // 是否只显示图形
  isCompact?: boolean;
}>();
</script>

<template>
  <div class="flex items-center gap-2 overflow-hidden">
    <img :src="logoUrl" :alt="isCompact ? globSetting.APP_TITLE : ''" class="size-7 shrink-0">
    <span v-if="!isCompact" class="truncate text-lg font-medium">{{ globSetting.APP_TITLE }}</span>
  </div>
</template>
