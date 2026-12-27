<script setup lang="ts">
withDefaults(defineProps<{
  name: string;
  size?: number;
}>(), {
  size: 32,
});
</script>

<template>
  <NAvatar round :size="size" class="shrink-0 bg-primary-soft! text-link!" aria-hidden="true">
    {{ [...name][0] }}
  </NAvatar>
</template>
