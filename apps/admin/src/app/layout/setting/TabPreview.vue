<script setup lang="ts">
import type { TabStyle } from "@celeris/core/tabs";

defineProps<{
  tabStyle: TabStyle;
}>();
</script>

<template>
  <!-- A few tabs and the page below them. 几个标签页及其下方的页面 -->
  <span class="flex flex-1 flex-col bg-frame px-3 pt-3" aria-hidden="true">
    <span class="flex h-5 items-center rounded-t-md" :class="{ 'bg-canvas/50': tabStyle === 'connected' }">
      <span class="flex w-1/3 items-center justify-center bg-panel" :class="tabStyle === 'connected' ? 'h-full rounded-t-md' : 'mb-1 h-4 rounded-sm shadow-block'">
        <span class="h-1 w-1/2 rounded-full bg-primary" />
      </span>
      <span v-for="index in 2" :key="index" class="flex w-1/4 justify-center" :class="{ 'mb-1': tabStyle === 'floating' }">
        <span class="h-1 w-1/2 rounded-full bg-input" />
      </span>
    </span>
    <span class="flex-1 bg-panel" :class="{ 'rounded-t-md': tabStyle === 'floating' }" />
  </span>
</template>
