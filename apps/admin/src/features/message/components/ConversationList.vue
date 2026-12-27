<script setup lang="ts">
import type { Conversation } from "@celeris/api/model";
import { getLatestMessage, useMessageStore } from "~/stores/message";
import { useMessageView } from "../useMessageView";
import ConversationItem from "./ConversationItem.vue";
import NewConversationDialog from "./NewConversationDialog.vue";

type ConversationFilter = "all" | "unread" | "direct" | "group";

const { t } = useI18n();
const messageStore = useMessageStore();
const { getName, getSummary } = useMessageView();

const keyword = ref("");
const filter = ref<ConversationFilter>("all");
const filterOptions = computed(() => (["all", "unread", "direct", "group"] as const).map(value => ({ value, label: t(`message.filters.${value}`) })));
const isDialogOpen = ref(false);

const results = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  return messageStore.conversations.filter(conversation => matchesFilter(conversation) && getSearchText(conversation).includes(text));
});

function matchesFilter({ id, type, unreadCount }: Conversation): boolean {
  if (filter.value === "unread") {
    // The open one has just been read, it stays until another one is opened
    // 当前打开的会话刚刚变为已读，在打开其他会话之前仍保留在列表中
    return unreadCount > 0 || id === messageStore.currentId;
  }
  return filter.value === "all" || type === filter.value;
}

function getSearchText(conversation: Conversation): string {
  const latest = getLatestMessage(conversation);
  return `${getName(conversation)} ${latest ? getSummary(latest) : ""}`.toLowerCase();
}
</script>

<template>
  <aside class="flex h-full flex-col">
    <div class="flex h-14 shrink-0 items-center gap-1 pr-2 pl-3">
      <NInput v-model:value="keyword" :placeholder="t('message.searchConversation')" clearable size="small">
        <template #prefix>
          <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
        </template>
      </NInput>
      <CAIconButton :label="t('message.newConversation')" icon="icon-[ca--chat-plus]" @click="isDialogOpen = true" />
    </div>
    <div class="px-3 pb-2">
      <CASegmented v-model="filter" :options="filterOptions" :label="t('message.filter')" class="flex! w-full *:flex-1 *:justify-center" />
    </div>
    <NScrollbar class="min-h-0 flex-1">
      <ul class="px-2 pb-2">
        <li v-for="conversation in results" :key="conversation.id">
          <ConversationItem :conversation="conversation" />
        </li>
      </ul>
      <NEmpty v-if="!results.length && !messageStore.isPending" :description="t(keyword ? 'common.noResults' : 'message.noConversations')" class="py-12" />
    </NScrollbar>
    <NewConversationDialog v-model:show="isDialogOpen" />
  </aside>
</template>
