<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
}>();
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border py-3.5 first:pt-0 last:border-b-0 last:pb-0">
    <div class="min-w-[min(16rem,60%)] flex-1">
      <h3>
        {{ title }}
      </h3>
      <p v-if="description" class="text-sm text-muted-foreground">
        {{ description }}
      </p>
    </div>
    <slot />
  </div>
</template>
