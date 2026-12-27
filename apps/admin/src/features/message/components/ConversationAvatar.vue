<script setup lang="ts">
import type { Conversation } from "@celeris/api/model";
import { useMessageView } from "../useMessageView";

defineProps<{
  conversation: Conversation;
  size?: number;
}>();

const { getName } = useMessageView();
</script>

<template>
  <AppTile v-if="conversation.type === 'bot'" icon="icon-[ca--approval]" color="green" :size="size ?? 40" />
  <NameAvatar v-else :name="getName(conversation)" :is-group="conversation.type === 'group'" :size="size ?? 40" />
</template>
