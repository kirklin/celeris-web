<script setup lang="ts">
import { useMessageView } from "../useMessageView";

const { t } = useI18n();
const { current, getSenderName, getSummary, jumpTo } = useMessageView();
const { formatShort } = useFormatTime();

const isOpen = ref(false);
const keyword = ref("");

// Ready to type as soon as it opens
// 打开后即可输入
const inputRef = useTemplateRef("input");
watch(inputRef, input => input?.focus());

// The latest ones first, they are looked for most
// 最新的消息排在最前，通常也是要找的
const results = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  return text
    ? current.value?.messages.filter(message => !message.isRecalled && message.content.type !== "system" && getSummary(message).toLowerCase().includes(text)).toReversed() ?? []
    : [];
});

watch(isOpen, () => {
  keyword.value = "";
});

function handleSelect(messageId: string) {
  isOpen.value = false;
  jumpTo(messageId);
}
</script>

<template>
  <NPopover v-model:show="isOpen" trigger="click" placement="bottom-end" :show-arrow="false" class="w-80! max-w-[calc(100vw-2rem)] p-2!">
    <template #trigger>
      <span class="inline-flex">
        <CAIconButton :label="t('message.searchMessage')" icon="icon-[ca--search]" :tooltip-disabled="isOpen" />
      </span>
    </template>
    <NInput ref="input" v-model:value="keyword" :placeholder="t('message.searchMessage')" clearable />
    <ul v-if="results.length" class="mt-2 max-h-80 overflow-y-auto">
      <li v-for="message in results" :key="message.id">
        <button type="button" class="w-full rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-hover" @click="handleSelect(message.id)">
          <span class="flex justify-between text-xs text-muted-foreground">
            <span class="truncate">{{ getSenderName(message) }}</span>
            <span class="shrink-0">{{ formatShort(message.sentAt) }}</span>
          </span>
          <span class="line-clamp-2 wrap-anywhere">{{ getSummary(message) }}</span>
        </button>
      </li>
    </ul>
    <p v-else-if="keyword.trim()" class="py-6 text-center text-muted-foreground">
      {{ t("common.noResults") }}
    </p>
  </NPopover>
</template>
