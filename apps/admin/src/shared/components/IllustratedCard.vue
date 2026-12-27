<script setup lang="ts">
import type { Component } from "vue";
import type { RouteLocationRaw } from "vue-router";

defineProps<{
  to: RouteLocationRaw;
  title: string;
  description: string;
  // One of `shared/illustrations`
  // `shared/illustrations` 中的一张设计图
  illustration: Component;
}>();
</script>

<template>
  <RouterLink :to="to" class="block h-full overflow-hidden rounded-xl bg-panel shadow-block transition-shadow hover:shadow-lg">
    <component :is="illustration" class="aspect-2/1" />
    <span class="block px-4 py-3">
      <span class="block truncate font-medium">{{ title }}</span>
      <span class="mt-0.5 block truncate text-sm text-muted-foreground">{{ description }}</span>
    </span>
  </RouterLink>
</template>
