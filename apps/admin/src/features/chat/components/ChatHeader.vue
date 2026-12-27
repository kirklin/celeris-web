<script setup lang="ts">
import type { ChatView } from "../useChat";
import { useChat } from "../useChat";
import ConversationMenu from "./ConversationMenu.vue";

defineEmits<{
  toggleSidebar: [];
}>();

const { t } = useI18n();
const { conversation, view, startConversation } = useChat();

// A new task has a heading of its own on the page
// 新任务页面中已有标题
const titles: Record<Exclude<ChatView, "chat">, string> = { automations: "chat.automation", skills: "chat.pluginsAndSkills", library: "chat.libraryTitle" };
const title = computed(() => view.value === "chat" ? conversation.value?.title : t(titles[view.value]));
</script>

<template>
  <header class="flex h-14 shrink-0 items-center gap-1 border-b border-border px-3">
    <CAIconButton :label="t('chat.toggleSidebar')" icon="icon-[ca--sidebar]" @click="$emit('toggleSidebar')" />
    <h1 v-if="title" class="min-w-0 truncate px-1 font-medium">
      {{ title }}
    </h1>
    <span class="flex-1" />
    <ConversationMenu v-if="view === 'chat' && conversation" :conversation="conversation" />
    <CAIconButton :label="t('chat.newTask')" icon="icon-[ca--compose]" @click="startConversation()" />
  </header>
</template>
