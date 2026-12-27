<script setup lang="ts">
import { useChat } from "../useChat";
import AssistantAvatar from "./AssistantAvatar.vue";
import ConversationMenu from "./ConversationMenu.vue";

defineProps<{
  shouldShowAssistantButton: boolean;
  shouldShowInfoButton: boolean;
}>();

defineEmits<{
  openAssistants: [];
  openInfo: [];
}>();

const { t } = useI18n();
const { assistant, conversation, startConversation } = useChat();
</script>

<template>
  <header class="flex h-14 shrink-0 items-center gap-1 border-b border-border px-3 md:px-4">
    <CAIconButton v-if="shouldShowAssistantButton" :label="t('chat.assistants')" icon="icon-[tabler--users]" @click="$emit('openAssistants')" />
    <div class="flex min-w-0 flex-1 items-center gap-3">
      <AssistantAvatar :name="assistant.name" :size="28" />
      <h1 class="truncate font-medium">
        {{ conversation?.title || assistant.name }}
      </h1>
    </div>
    <CAIconButton :label="t('chat.newConversation')" icon="icon-[tabler--message-circle-plus]" @click="startConversation" />
    <ConversationMenu v-if="conversation" :conversation="conversation" />
    <CAIconButton v-if="shouldShowInfoButton" :label="t('chat.info')" icon="icon-[tabler--layout-sidebar-right]" @click="$emit('openInfo')" />
  </header>
</template>
