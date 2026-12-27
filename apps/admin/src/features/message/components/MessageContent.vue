<script setup lang="ts">
import type { MessageContent } from "@celeris/api/model";
import { parseText } from "../parseText";
import { useMessageView } from "../useMessageView";
import ApprovalCard from "./ApprovalCard.vue";
import FileCard from "./FileCard.vue";

const { content } = defineProps<{
  content: MessageContent;
  isMine: boolean;
}>();

const { t } = useI18n();
const { members } = useMessageView();

const parts = computed(() => content.type === "text"
  ? parseText(content.text, [...members.value.map(({ name }) => name), t("message.everyone")])
  : []);
</script>

<template>
  <ApprovalCard v-if="content.type === 'approval'" :request-id="content.requestId" />
  <div v-else-if="content.type === 'text'" class="rounded-xl px-3 py-2" :class="isMine ? 'bg-primary-soft' : 'bg-sunken'">
    <slot name="quote" />
    <p class="wrap-anywhere whitespace-pre-wrap">
      <template v-for="({ type, text }, index) in parts" :key="index">
        <a v-if="type === 'link'" :href="text" target="_blank" rel="noopener noreferrer" class="text-link hover:underline">{{ text }}</a>
        <span v-else-if="type === 'mention'" class="text-link">{{ text }}</span>
        <template v-else>
          {{ text }}
        </template>
      </template>
    </p>
  </div>
  <div v-else>
    <slot name="quote" />
    <NImage v-if="content.type === 'image'" :src="content.url" :alt="content.name" class="overflow-hidden rounded-xl border border-border" :img-props="{ class: 'max-h-60 max-w-full object-contain' }" />
    <FileCard v-else-if="content.type === 'file'" :name="content.name" :size="content.size" :url="content.url" />
  </div>
</template>
