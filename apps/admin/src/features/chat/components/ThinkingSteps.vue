<script setup lang="ts">
import type { ChatMessage } from "../types";

const { thinking, isActive } = defineProps<{
  thinking: NonNullable<ChatMessage["thinking"]>;
  isActive: boolean;
}>();

const { t } = useI18n();

// The steps are in view while they happen, and out of the way once the answer is there
// 思考时展开步骤，开始回答后自动收起
const isOpen = ref(isActive);
watch(() => isActive, (value) => {
  isOpen.value = value;
});
</script>

<template>
  <div>
    <button type="button" class="flex h-7 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      <CAIcon icon="icon-[ca--bulb]" class="text-base!" />
      {{ isActive ? t("chat.thinking") : t("chat.thoughtFor", { seconds: Math.max(1, Math.round(thinking.duration / 1000)) }) }}
      <CAIcon icon="icon-[ca--chevron-down]" class="text-sm! transition-transform" :class="{ 'rotate-180': isOpen }" />
    </button>
    <ol v-if="isOpen" class="mt-1 ml-[7px] flex flex-col gap-1.5 border-l border-border pl-4 text-sm text-muted-foreground">
      <li v-for="(step, index) in thinking.steps" :key="step" :class="{ 'animate-pulse': isActive && index === thinking.steps.length - 1 }">
        {{ step }}
      </li>
    </ol>
  </div>
</template>
