<script setup lang="ts">
defineProps<{
  label: string;
  icon?: string;
  // Something other than usual was chosen
  // 是否选择了默认值以外的内容
  isActive?: boolean;
}>();
</script>

<template>
  <button
    type="button"
    class="flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm whitespace-nowrap transition-colors"
    :class="isActive ? 'bg-primary-soft text-link' : 'hover:bg-hover'"
  >
    <CAIcon v-if="icon" :icon="icon" class="text-base!" />
    <span class="max-w-32 truncate">{{ label }}</span>
    <CAIcon icon="icon-[ca--chevron-right]" class="-ml-1 text-xs! opacity-50" />
  </button>
</template>
