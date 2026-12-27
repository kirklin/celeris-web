<script setup lang="ts">
defineProps<{
  label: string;
  hint?: string;
}>();
</script>

<template>
  <div class="flex min-h-13 items-center gap-4 py-2">
    <dt class="w-28 shrink-0 text-muted-foreground">
      {{ label }}
    </dt>
    <dd class="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
      <slot />
      <span v-if="hint" class="text-sm text-muted-foreground">{{ hint }}</span>
    </dd>
  </div>
</template>
