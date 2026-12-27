<script setup lang="ts">
import type { Conversation } from "../types";
import { useChat } from "../useChat";
import { isUnfinished } from "../useReplies";
import ConversationMenu from "./ConversationMenu.vue";

const { conversation } = defineProps<{
  conversation: Conversation;
}>();

defineEmits<{
  open: [];
}>();

const { t } = useI18n();
const { conversation: selected, view } = useChat();

const isSelected = computed(() => view.value === "chat" && selected.value?.id === conversation.id);
const isReplying = computed(() => isUnfinished(conversation.messages.at(-1)));
const isWaiting = computed(() => conversation.messages.some(({ action }) => action?.status === "pending"));
</script>

<template>
  <li class="group flex items-center rounded-lg pr-1 transition-colors" :class="isSelected ? 'bg-primary-soft' : 'hover:bg-hover'">
    <button type="button" class="flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 text-left" :aria-current="isSelected" @click="$emit('open')">
      <CAIcon icon="icon-[ca--chat]" class="text-muted-foreground" />
      <span class="min-w-0 flex-1 truncate">{{ conversation.title }}</span>
      <!-- The assistant is at work, or waits for an answer. 助手正在处理，或正在等待确认 -->
      <span v-if="isReplying" class="size-2 animate-pulse rounded-full bg-primary" role="img" :aria-label="t('chat.replying')" />
      <span v-else-if="isWaiting" class="size-2 rounded-full bg-warning" role="img" :aria-label="t('chat.waitingForYou')" />
    </button>
    <span class="hidden group-focus-within:flex group-hover:flex pointer-coarse:flex">
      <ConversationMenu :conversation="conversation" />
    </span>
  </li>
</template>
