<script setup lang="ts">
import type { Tab } from "@celeris/core/tabs";

defineProps<{
  tab: Tab;
  isActive?: boolean;
  isPinned?: boolean;
}>();

defineEmits<{
  togglePin: [];
  close: [];
}>();

const { t } = useI18n();
</script>

<template>
  <!-- One button on each side keeps the title centred, and hidden buttons keep their place, so nothing moves under the pointer -->
  <!-- 两侧各一个按钮，标题始终居中；按钮隐藏时仍然占位，鼠标经过时不会移动 -->
  <div
    class="group relative h-8 shrink-0 rounded-lg transition-colors"
    :class="isActive ? 'bg-panel font-medium shadow-block' : 'text-muted-foreground hover:bg-hover hover:text-foreground'"
  >
    <RouterLink :to="tab.fullPath" class="flex h-full items-center rounded-lg px-6" :aria-current="isActive ? 'page' : undefined">
      {{ t(tab.title) }}
    </RouterLink>
    <button
      type="button"
      :title="t(isPinned ? 'layout.unpinTab' : 'layout.pinTab')"
      :aria-label="t(isPinned ? 'layout.unpinTab' : 'layout.pinTab')"
      class="absolute inset-y-1.5 left-0.5 flex w-5 items-center justify-center rounded text-muted-foreground hover:bg-hover hover:text-foreground"
      :class="{ 'opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100': !isPinned }"
      @click="$emit('togglePin')"
    >
      <CAIcon :icon="isPinned ? 'icon-[ca--pin-filled]' : 'icon-[ca--pin]'" class="text-sm!" />
    </button>
    <button
      v-if="!isPinned"
      type="button"
      :title="t('common.close')"
      :aria-label="t('common.close')"
      class="absolute inset-y-1.5 right-0.5 flex w-5 items-center justify-center rounded text-muted-foreground opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-hover hover:text-foreground pointer-coarse:opacity-100"
      @click="$emit('close')"
    >
      <CAIcon icon="icon-[ca--close]" class="text-sm!" />
    </button>
  </div>
</template>
