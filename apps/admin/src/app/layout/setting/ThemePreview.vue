<script setup lang="ts">
import type { ThemeTokens } from "@celeris/theme";

defineProps<{
  tokens: ThemeTokens;
}>();
</script>

<template>
  <!-- The frame, the menu on it and the panel. 底框、其上的菜单和内容面板 -->
  <span class="flex gap-1.5 overflow-hidden p-1.5" :style="{ backgroundColor: tokens.frame }" aria-hidden="true">
    <span class="flex w-1/4 flex-col gap-1 pt-1">
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.primary }" />
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.input }" />
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.input }" />
    </span>
    <span class="flex flex-1 flex-col gap-1 rounded-sm p-1.5" :style="{ backgroundColor: tokens.panel }">
      <span class="h-1 w-1/2 rounded-full" :style="{ backgroundColor: tokens.subtleForeground }" />
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.border }" />
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.border }" />
    </span>
  </span>
</template>
