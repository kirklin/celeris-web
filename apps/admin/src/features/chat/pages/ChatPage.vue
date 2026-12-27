<script setup lang="ts">
import AssistantList from "../components/AssistantList.vue";
import ChatInfo from "../components/ChatInfo.vue";
import ChatInput from "../components/ChatInput.vue";
import ChatMessages from "../components/ChatMessages.vue";
import ChatToolbar from "../components/ChatToolbar.vue";
import { provideChat } from "../useChat";

const { assistant, conversation } = provideChat();

// Three columns need a wide screen. Below that the two outer ones open as drawers
// 三栏需要较宽的屏幕，屏幕较窄时两侧的栏以抽屉形式打开
const isAssistantColumnShown = useMediaQuery("(min-width: 1024px)");
const isInfoColumnShown = useMediaQuery("(min-width: 1280px)");
const isAssistantDrawerOpen = ref(false);
const isInfoDrawerOpen = ref(false);

// Choosing something in a drawer is what it was opened for
// 在抽屉中选择后自动关闭
watch([() => assistant.value.id, () => conversation.value?.id], () => {
  isAssistantDrawerOpen.value = false;
  isInfoDrawerOpen.value = false;
});
</script>

<template>
  <!-- Two panels: the assistants, then the conversation with everything about it on the right -->
  <!-- 两块面板：左侧为助手列表，右侧为会话及其相关信息 -->
  <div class="flex h-full gap-2 bg-frame">
    <AssistantList v-if="isAssistantColumnShown" class="w-64 shrink-0 rounded-xl bg-panel" />
    <NDrawer v-else v-model:show="isAssistantDrawerOpen" placement="left" :width="280">
      <AssistantList />
    </NDrawer>

    <div class="flex min-w-0 flex-1 rounded-xl bg-panel">
      <div class="flex min-w-0 flex-1 flex-col">
        <ChatToolbar
          :should-show-assistant-button="!isAssistantColumnShown"
          :should-show-info-button="!isInfoColumnShown"
          @open-assistants="isAssistantDrawerOpen = true"
          @open-info="isInfoDrawerOpen = true"
        />
        <ChatMessages class="min-h-0 flex-1" />
        <ChatInput class="shrink-0" />
      </div>

      <ChatInfo v-if="isInfoColumnShown" class="w-72 shrink-0 border-l border-border" />
      <NDrawer v-else v-model:show="isInfoDrawerOpen" placement="right" :width="300">
        <ChatInfo />
      </NDrawer>
    </div>
  </div>
</template>
