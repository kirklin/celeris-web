<script setup lang="ts">
import type { ThemeTokens } from "@celeris/theme";

defineProps<{
  tokens: ThemeTokens;
}>();
</script>

<template>
  <!-- The frame, the menu on it and a page made of blocks. 底框、其上的菜单，以及由区块组成的页面 -->
  <span class="flex gap-1.5 overflow-hidden p-1.5" :style="{ backgroundColor: tokens.frame }" aria-hidden="true">
    <span class="flex w-1/4 flex-col gap-1 pt-0.5">
      <span class="rounded-[3px] p-0.5" :style="{ backgroundColor: tokens.panel }">
        <span class="block h-1 rounded-full" :style="{ backgroundColor: tokens.primary }" />
      </span>
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.input }" />
      <span class="h-1 rounded-full" :style="{ backgroundColor: tokens.input }" />
    </span>
    <span class="grid flex-1 grid-cols-2 gap-1 rounded-sm p-1" :style="{ backgroundColor: tokens.canvas }">
      <span class="rounded-[3px]" :style="{ backgroundColor: tokens.panel }" />
      <span class="rounded-[3px]" :style="{ backgroundColor: tokens.panel }" />
      <span class="col-span-2 rounded-[3px]" :style="{ backgroundColor: tokens.panel }" />
    </span>
  </span>
</template>
