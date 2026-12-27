<script setup lang="ts">
import { useMessageStore } from "~/stores/message";
import { groupMessages } from "../groupMessages";
import { useMessageView } from "../useMessageView";
import MessageItem from "./MessageItem.vue";

const { t } = useI18n();
const messageStore = useMessageStore();
const { current, getName, typingMembers } = useMessageView();
const { formatDay } = useFormatTime();

const scrollRef = useTemplateRef<HTMLElement>("scroll");
const contentRef = useTemplateRef<HTMLElement>("content");

// Whether the user is at the end of the conversation, so new messages may scroll into view
// 用户是否位于会话末尾，新消息到来时可以自动滚动
const isFollowing = ref(true);

const items = computed(() => groupMessages(current.value?.messages ?? []));
const typingName = computed(() => current.value && typingMembers.value[current.value.id]);

// Messages that came in while the user was reading further up
// 用户向上翻阅期间收到的消息数量
const newCount = ref(0);

function scrollToBottom() {
  scrollRef.value?.scrollTo({ top: scrollRef.value.scrollHeight });
  newCount.value = 0;
}

// Stay at the latest message while pictures load, the input grows, or the page comes back into view
// 图片加载、输入框变高或返回页面时，始终停留在最新消息处
useResizeObserver([scrollRef, contentRef], () => {
  if (isFollowing.value) {
    scrollToBottom();
  }
});

function handleScroll() {
  const { scrollHeight, scrollTop, clientHeight } = scrollRef.value!;
  isFollowing.value = scrollHeight - scrollTop - clientHeight < 80;
  if (isFollowing.value) {
    newCount.value = 0;
  }
}

watch(() => items.value.length, (length, previousLength) => {
  if (items.value.at(-1)?.message.isMine) {
    isFollowing.value = true;
    nextTick(scrollToBottom);
  } else if (!isFollowing.value && length > previousLength) {
    newCount.value += length - previousLength;
  }
});
</script>

<template>
  <div class="relative">
    <div ref="scroll" class="h-full overflow-y-auto overscroll-contain" @scroll.passive="handleScroll">
      <div ref="content" class="px-3 pt-2 pb-4 md:px-4" role="log" :aria-label="current && getName(current)">
        <template v-for="{ message, isNewDay, isGroupStart } in items" :key="message.id">
          <p v-if="isNewDay" class="pt-4 pb-1 text-center text-xs text-subtle-foreground">
            {{ formatDay(message.sentAt) }}
          </p>
          <p v-if="message.id === messageStore.firstUnreadId" class="flex items-center gap-3 py-2 text-xs text-link before:h-px before:flex-1 before:bg-primary-soft after:h-px after:flex-1 after:bg-primary-soft">
            {{ t("message.newMessages") }}
          </p>
          <MessageItem :message="message" :is-group-start="isGroupStart || message.id === messageStore.firstUnreadId" />
        </template>

        <div v-if="typingName" class="flex items-center gap-2 pt-4">
          <NameAvatar :name="typingName" />
          <span class="flex h-9 items-center gap-1 rounded-xl bg-sunken px-3" role="status" :aria-label="t('message.memberTyping', { name: typingName })">
            <span v-for="index in 3" :key="index" class="size-1.5 animate-pulse rounded-full bg-subtle-foreground" :style="{ animationDelay: `${index * 150}ms` }" />
          </span>
        </div>
      </div>
    </div>

    <NButton v-if="newCount" round size="small" class="absolute! bottom-3 left-1/2 -translate-x-1/2 bg-popover! shadow-block" @click="scrollToBottom">
      <template #icon>
        <CAIcon icon="icon-[ca--chevron-down]" class="text-base!" />
      </template>
      {{ t("message.newCount", { count: newCount }) }}
    </NButton>
  </div>
</template>
