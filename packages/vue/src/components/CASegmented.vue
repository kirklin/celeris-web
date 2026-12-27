<script setup lang="ts" generic="Value extends string | number | boolean">
import { useId } from "vue";

defineProps<{
  options: { value: Value; label: string }[];
  /**
   * What is being chosen, for screen readers
   * 选择的内容，供屏幕阅读器朗读
   */
  label: string;
  disabled?: boolean;
}>();

const model = defineModel<Value>({ required: true });
const name = useId();
</script>

<template>
  <!-- Real radio buttons below, so the arrow keys work. 内部使用原生单选按钮，因此支持方向键 -->
  <div role="radiogroup" :aria-label="label" class="inline-flex max-w-full overflow-x-auto rounded-lg bg-sunken p-0.5 [scrollbar-width:none]" :class="{ 'opacity-60': disabled }">
    <label
      v-for="option in options"
      :key="String(option.value)"
      class="flex h-7 shrink-0 items-center rounded-md px-3 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-primary"
      :class="[
        model === option.value ? 'bg-popover text-foreground shadow-block dark:bg-input' : 'text-muted-foreground hover:text-foreground',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
      ]"
    >
      <input v-model="model" type="radio" :name="name" :value="option.value" :disabled="disabled" class="sr-only">
      {{ option.label }}
    </label>
  </div>
</template>
