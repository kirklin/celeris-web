<script setup lang="ts">
import type { VirtualListInst } from "naive-ui";
import type { ChatMessage } from "../types";
import { formatToDateTime } from "@celeris/core/utils";
import { useChat } from "../useChat";
import AssistantAvatar from "./AssistantAvatar.vue";

const { t } = useI18n();
const { assistant, conversation, replyingId } = useChat();
const listRef = useTemplateRef<VirtualListInst>("list");

const isReplying = computed(() => replyingId.value !== undefined && replyingId.value === conversation.value?.id);

// The waiting dots are the last item, so that they scroll with the messages
// 等待回复的提示作为最后一项，与消息一起滚动
const items = computed<(ChatMessage & { isWaiting?: boolean })[]>(() => {
  const messages = conversation.value?.messages ?? [];
  return isReplying.value ? [...messages, { id: "waiting", isMine: false, text: "", date: 0, isWaiting: true }] : messages;
});

// Always show the latest message
// 始终显示最新的消息
watch([() => conversation.value?.id, () => items.value.length], async () => {
  await nextTick();
  listRef.value?.scrollTo({ position: "bottom" });
}, { immediate: true, flush: "post" });
</script>

<template>
  <div>
    <div v-if="!items.length" class="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
      <AssistantAvatar :name="assistant.name" :size="48" />
      <h2 class="text-xl font-medium">
        {{ assistant.name }}
      </h2>
      <p class="max-w-md text-muted-foreground">
        {{ assistant.description }}
      </p>
    </div>
    <!-- Only the messages on the screen are rendered, so long conversations stay fast. 只渲染可见的消息，长会话也能保持流畅 -->
    <NVirtualList v-else ref="list" class="h-full" :item-size="72" :items="items" item-resizable key-field="id">
      <template #default="{ item }: { item: ChatMessage & { isWaiting?: boolean } }">
        <div class="mx-auto w-full max-w-3xl px-4 py-3">
          <div v-if="item.isMine" class="flex justify-end">
            <p class="max-w-[80%] rounded-xl bg-primary-soft px-4 py-2.5 wrap-anywhere whitespace-pre-wrap" :title="formatToDateTime(item.date)">
              {{ item.text }}
            </p>
          </div>
          <div v-else class="flex gap-3">
            <AssistantAvatar :name="assistant.name" :size="28" />
            <span v-if="item.isWaiting" class="flex h-7 items-center gap-1" role="status" :aria-label="t('chat.replying')">
              <span v-for="index in 3" :key="index" class="size-1.5 animate-pulse rounded-full bg-subtle-foreground" :style="{ animationDelay: `${index * 150}ms` }" />
            </span>
            <p v-else class="min-w-0 pt-0.5 wrap-anywhere whitespace-pre-wrap" :title="formatToDateTime(item.date)">
              {{ item.text }}
            </p>
          </div>
        </div>
      </template>
    </NVirtualList>
  </div>
</template>
