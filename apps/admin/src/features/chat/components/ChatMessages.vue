<script setup lang="ts">
import { useChat } from "../useChat";
import AnswerItem from "./AnswerItem.vue";
import QuestionItem from "./QuestionItem.vue";

const { conversation } = useChat();

const scrollRef = useTemplateRef<HTMLElement>("scroll");
const contentRef = useTemplateRef<HTMLElement>("content");
const { scrollToEnd } = useFollowEnd(scrollRef, contentRef);

const messages = computed(() => conversation.value?.messages ?? []);

// A question of one's own always scrolls into view
// 自己发送问题后，始终滚动到末尾
watch(() => messages.value.length, () => nextTick(scrollToEnd));
</script>

<template>
  <div ref="scroll" class="overflow-y-auto overscroll-contain">
    <div ref="content" class="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-6" role="log" :aria-label="conversation?.title">
      <template v-for="(message, index) in messages" :key="message.id">
        <QuestionItem v-if="message.isMine" :message="message" />
        <AnswerItem v-else :message="message" :is-last="index === messages.length - 1" />
      </template>
    </div>
  </div>
</template>
