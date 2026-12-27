<script setup lang="ts">
defineProps<{
  isSuccess: boolean;
  title: string;
  description: string;
}>();
</script>

<template>
  <header class="flex gap-3">
    <CAIcon
      :icon="isSuccess ? 'icon-[tabler--circle-check-filled]' : 'icon-[tabler--circle-x-filled]'"
      class="mt-0.5 text-2xl!"
      :class="isSuccess ? 'text-success' : 'text-error'"
    />
    <div class="min-w-0">
      <h1 class="text-xl font-medium">
        {{ title }}
      </h1>
      <p class="mt-1 text-muted-foreground">
        {{ description }}
      </p>
    </div>
  </header>
</template>
