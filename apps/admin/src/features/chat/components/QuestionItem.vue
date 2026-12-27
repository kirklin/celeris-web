<script setup lang="ts">
import type { ChatMessage } from "../types";
import { formatToDateTime } from "@celeris/core/utils";
import { useChat } from "../useChat";

const { message } = defineProps<{
  message: ChatMessage;
}>();

const { t } = useI18n();
const { copy } = useCopy();
const { formatMoment } = useFormatTime();
const { getSkill } = useChat();
const skill = computed(() => getSkill(message.skillId));
</script>

<template>
  <div class="group flex flex-col items-end gap-1.5">
    <template v-for="{ id, kind, name, size, url } in message.attachments" :key="id">
      <span v-if="kind === 'group'" class="flex h-9 max-w-[85%] items-center gap-2 rounded-xl border border-border px-3">
        <CAIcon icon="icon-[ca--users]" class="text-muted-foreground" />
        <span class="truncate">{{ name }}</span>
      </span>
      <FileCard v-else :name="name" :size="size ?? 0" :url="url" />
    </template>
    <p v-if="message.text || skill" class="max-w-[85%] rounded-xl bg-primary-soft px-4 py-2.5 leading-6 wrap-anywhere whitespace-pre-wrap">
      <span v-if="skill" class="mr-1.5 text-link">{{ skill.name }}</span>{{ message.text }}
    </p>
    <div class="-mt-0.5 -mr-1.5 flex h-7 items-center opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
      <time :title="formatToDateTime(message.date)" class="mr-1 text-xs text-subtle-foreground tabular-nums">{{ formatMoment(message.date) }}</time>
      <CAIconButton :label="t('common.copy')" icon="icon-[ca--copy]" class="size-7!" @click="copy(message.text)" />
    </div>
  </div>
</template>
