<script setup lang="ts">
import type { ComposerMenuItem } from "../useComposerMenu";

const { id, items, activeIndex } = defineProps<{
  // So that the input box can name the active item to screen readers
  // 输入框通过该 id 告知屏幕阅读器当前选项
  id: string;
  items: ComposerMenuItem[];
  activeIndex: number;
  hasBack: boolean;
}>();

defineEmits<{
  "update:activeIndex": [index: number];
  "back": [];
}>();

const { t } = useI18n();
const listRef = useTemplateRef<HTMLElement>("list");

watch(() => activeIndex, () => nextTick(() => {
  listRef.value?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
}));
</script>

<template>
  <!-- The focus stays in the input box. 焦点始终保留在输入框中 -->
  <div class="border-b border-border" @mousedown.prevent>
    <div :id="id" ref="list" role="listbox" class="max-h-[min(22rem,40vh)] overflow-y-auto overscroll-contain p-2">
      <template v-for="(item, index) in items" :key="item.key">
        <p v-if="item.group !== items[index - 1]?.group" class="flex h-7 items-center px-2 text-xs text-subtle-foreground not-first:mt-1" role="presentation">
          <button v-if="hasBack && index === 0" type="button" class="-ml-1.5 flex items-center gap-0.5 rounded-md py-0.5 pr-1.5 transition-colors hover:bg-hover hover:text-foreground" :aria-label="t('chat.back')" @click="$emit('back')">
            <CAIcon icon="icon-[ca--chevron-left]" class="text-sm!" />
            {{ item.group }}
          </button>
          <template v-else>
            {{ item.group }}
          </template>
        </p>
        <div
          :id="`${id}-${index}`"
          role="option"
          :aria-selected="index === activeIndex"
          class="flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2"
          :class="{ 'bg-hover': index === activeIndex }"
          @mousemove="$emit('update:activeIndex', index)"
          @click="item.select"
        >
          <CAIcon v-if="item.icon" :icon="item.icon" />
          <span class="max-w-[60%] shrink-0 truncate">{{ item.label }}</span>
          <span class="min-w-0 flex-1 truncate text-subtle-foreground">{{ item.hint }}</span>
          <CAIcon v-if="item.hasMore" icon="icon-[ca--chevron-right]" class="text-sm! text-subtle-foreground" />
          <CAIcon v-else-if="item.isChecked" icon="icon-[ca--check]" class="text-link" />
        </div>
      </template>
      <p v-if="!items.length" class="py-6 text-center text-muted-foreground">
        {{ t("common.noResults") }}
      </p>
    </div>
  </div>
</template>
