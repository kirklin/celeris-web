<script setup lang="ts" generic="Value extends string">
defineProps<{
  // The same for all options of one choice
  // 同一组选项使用相同的名称
  name: string;
  value: Value;
  label: string;
}>();

const selected = defineModel<Value>({ required: true });
</script>

<template>
  <!-- One option of a choice, with a picture of what it looks like. 带有预览图的单选项 -->
  <label
    class="cursor-pointer overflow-hidden rounded-lg border transition-colors has-focus-visible:outline-2 has-focus-visible:outline-primary"
    :class="selected === value ? 'border-primary' : 'border-border hover:border-input'"
  >
    <input v-model="selected" type="radio" :name="name" :value="value" class="sr-only">
    <span class="flex h-16">
      <slot />
    </span>
    <span class="block py-1.5 text-center text-sm" :class="{ 'bg-primary-soft text-link': selected === value }">{{ label }}</span>
  </label>
</template>
