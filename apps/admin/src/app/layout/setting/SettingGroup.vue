<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>

<template>
  <section>
    <h3 class="mb-3 font-medium">
      {{ title }}
    </h3>
    <slot />
  </section>
</template>
