<script setup lang="ts">
defineProps<{
  name: string;
  value: string;
  label: string;
  color: string;
}>();

const selected = defineModel<string>({ required: true });
</script>

<template>
  <label :title="label" class="flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-transparent has-checked:border-primary has-focus-visible:outline-2 has-focus-visible:outline-primary">
    <input v-model="selected" type="radio" :name="name" :value="value" :aria-label="label" class="sr-only">
    <span class="size-5 rounded-full border border-foreground/10" :style="{ backgroundColor: color }" />
  </label>
</template>
