<script setup lang="ts">
import { EMOJIS } from "../emojis";

defineOptions({ inheritAttrs: false });

defineProps<{
  label: string;
}>();

const emit = defineEmits<{
  select: [emoji: string];
}>();

const isOpen = ref(false);

function handleSelect(emoji: string) {
  isOpen.value = false;
  emit("select", emoji);
}
</script>

<template>
  <NPopover v-model:show="isOpen" trigger="click" placement="top-start" :show-arrow="false" class="p-2!">
    <template #trigger>
      <span class="inline-flex">
        <CAIconButton :label="label" icon="icon-[ca--smile]" placement="top" :tooltip-disabled="isOpen" v-bind="$attrs" />
      </span>
    </template>
    <div class="grid grid-cols-8">
      <button v-for="emoji in EMOJIS" :key="emoji" type="button" class="flex size-8 items-center justify-center rounded-md text-lg transition-colors hover:bg-hover" @click="handleSelect(emoji)">
        {{ emoji }}
      </button>
    </div>
  </NPopover>
</template>
