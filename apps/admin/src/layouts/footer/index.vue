<script setup lang="ts">
defineOptions({
  name: "FooterLayout",
});

const currentYear = new Date().getFullYear();
</script>

<template>
  <p class="mb-2 md:mb-4 text-center text-sm text-gray-500">
    2023–{{ currentYear }} © Celeris Web Admin By Kirk Lin.
  </p>
</template>
