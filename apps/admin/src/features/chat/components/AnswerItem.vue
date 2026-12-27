<script setup lang="ts">
import type { ChatMessage, Rating } from "../types";
import { formatToDateTime } from "@celeris/core/utils";
import { useChat } from "../useChat";
import { isUnfinished } from "../useReplies";
import ActionCard from "./ActionCard.vue";
import AssistantAvatar from "./AssistantAvatar.vue";
import MarkdownText from "./MarkdownText.vue";
import ThinkingSteps from "./ThinkingSteps.vue";

const { message, isLast } = defineProps<{
  message: ChatMessage;
  isLast: boolean;
}>();

const { t } = useI18n();
const { copy } = useCopy();
const { formatMoment } = useFormatTime();
const { rate, regenerate } = useChat();

const isBusy = computed(() => isUnfinished(message));
const ratings: { key: Rating; icon: string; activeIcon: string }[] = [
  { key: "like", icon: "icon-[ca--thumb-up]", activeIcon: "icon-[ca--thumb-up-filled]" },
  { key: "dislike", icon: "icon-[ca--thumb-down]", activeIcon: "icon-[ca--thumb-down-filled]" },
];
</script>

<template>
  <div class="group flex gap-3">
    <AssistantAvatar :size="28" :is-busy="isBusy" class="mt-px max-md:hidden" />
    <div class="flex min-w-0 flex-1 flex-col gap-2 pt-0.5" :aria-busy="isBusy">
      <ThinkingSteps v-if="message.thinking" :thinking="message.thinking" :is-active="message.status === 'thinking'" />
      <span v-if="message.status === 'waiting'" class="flex h-7 items-center gap-1" role="status" :aria-label="t('chat.replying')">
        <span v-for="index in 3" :key="index" class="size-1.5 animate-pulse rounded-full bg-subtle-foreground" :style="{ animationDelay: `${index * 150}ms` }" />
      </span>
      <MarkdownText v-if="message.text" :text="message.text" :is-partial="message.status !== undefined" />
      <p v-if="message.status === 'stopped'" class="text-sm text-muted-foreground">
        {{ t("chat.stopped") }}
      </p>
      <ActionCard v-if="message.action" :message="message" />

      <!-- The latest answer keeps its actions, older ones show them on hover. 最新的回答始终显示操作，更早的回答在悬停时显示 -->
      <div
        v-if="!isBusy"
        class="-ml-1.5 flex items-center transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100"
        :class="{ 'opacity-0': !isLast }"
      >
        <CAIconButton :label="t('common.copy')" icon="icon-[ca--copy]" class="size-7!" @click="copy(message.text)" />
        <CAIconButton v-if="isLast" :label="t('chat.regenerate')" icon="icon-[ca--refresh]" class="size-7!" @click="regenerate" />
        <CAIconButton
          v-for="{ key, icon, activeIcon } in ratings"
          :key="key"
          :label="t(`chat.${key}`)"
          :icon="message.rating === key ? activeIcon : icon"
          class="size-7!"
          :class="{ 'text-link!': message.rating === key }"
          :aria-pressed="message.rating === key"
          @click="rate(message, key)"
        />
        <time :title="formatToDateTime(message.date)" class="ml-1.5 text-xs text-subtle-foreground tabular-nums opacity-0 transition-opacity group-hover:opacity-100 pointer-coarse:opacity-100">
          {{ formatMoment(message.date) }}
        </time>
      </div>
    </div>
  </div>
</template>
