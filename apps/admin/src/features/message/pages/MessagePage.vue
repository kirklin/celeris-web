<script setup lang="ts">
import { useMessageStore } from "~/stores/message";
import ConversationHeader from "../components/ConversationHeader.vue";
import ConversationInfo from "../components/ConversationInfo.vue";
import ConversationList from "../components/ConversationList.vue";
import MessageInput from "../components/MessageInput.vue";
import MessageList from "../components/MessageList.vue";
import { provideMessageView } from "../useMessageView";

const { t } = useI18n();
const messageStore = useMessageStore();
const { current } = provideMessageView();
const { isDesktop } = useScreen();

// The details need a wide screen to stand next to the conversation. Below that they open as a drawer
// 屏幕足够宽时，详情显示在会话旁边，否则以抽屉形式打开
const isInfoColumnShown = useMediaQuery("(min-width: 1280px)");
const isInfoOpen = ref(false);

// There is always a conversation next to the list. A phone starts with the list alone
// 列表旁边始终显示一个会话；手机上先只显示列表
watch([isDesktop, () => messageStore.conversations.length > 0], ([isBeside, hasConversations]) => {
  if (isBeside && hasConversations && !current.value) {
    messageStore.open(messageStore.conversations[0].id);
  }
}, { immediate: true });
</script>

<template>
  <!-- Two panels: the conversations, then the one that is open -->
  <!-- 两块面板：左侧为会话列表，右侧为当前会话 -->
  <div class="flex h-full gap-2 bg-frame">
    <ConversationList v-if="isDesktop || !current" class="w-full rounded-xl bg-panel lg:w-76 lg:shrink-0" />

    <div v-if="isDesktop || current" class="flex min-w-0 flex-1 rounded-xl bg-panel">
      <template v-if="current">
        <div class="flex min-w-0 flex-1 flex-col">
          <ConversationHeader v-model:is-info-open="isInfoOpen" :has-back-button="!isDesktop" />
          <MessageList :key="current.id" class="min-h-0 flex-1" />
          <MessageInput v-if="current.type !== 'bot'" class="shrink-0" />
        </div>
        <ConversationInfo v-if="isInfoColumnShown && isInfoOpen" class="w-76 shrink-0 border-l border-border" />
        <NDrawer v-if="!isInfoColumnShown" v-model:show="isInfoOpen" :width="320">
          <ConversationInfo />
        </NDrawer>
      </template>
      <NEmpty v-else-if="!messageStore.isPending" :description="t(messageStore.conversations.length ? 'message.chooseConversation' : 'message.noConversations')" class="m-auto" />
    </div>
  </div>
</template>
