<script setup lang="ts">
defineProps<{
  label: string;
}>();

const isOn = defineModel<boolean>({ required: true });
</script>

<template>
  <label class="flex h-9 cursor-pointer items-center justify-between">
    {{ label }}
    <NSwitch v-model:value="isOn" size="small" :aria-label="label" />
  </label>
</template>
