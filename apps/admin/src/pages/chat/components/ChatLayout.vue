<script setup lang="ts">
import { breakpoints, isGreaterOrEqual2xl } from "@celeris/hooks";
import { chatContextInjectionKey } from "~/pages/chat/chatContext";
import { defaultAssistant } from "~/pages/chat/data";
import AssistantSidebar from "./AssistantSidebar/index.vue";
import ChatHistorySidebar from "./ChatHistorySidebar/index.vue";
import ChatPanel from "./ChatPanel/index.vue";

provide(chatContextInjectionKey, {
  selectedAssistantRef: ref(defaultAssistant),
});
const siderWidth = computed(() => isGreaterOrEqual2xl.value ? 360 : 240);

// There is no room for three columns on small screens, so both sidebars start closed and open on top of the chat
// 小屏幕放不下三栏，两侧边栏默认收起，展开时覆盖在会话上方
const isCompact = breakpoints.smaller("lg");
const isAssistantSidebarCollapsed = ref(isCompact.value);
const isHistorySidebarCollapsed = ref(isCompact.value);
watch(isCompact, (compact) => {
  isAssistantSidebarCollapsed.value = compact;
  isHistorySidebarCollapsed.value = compact;
});
</script>

<template>
  <!-- 采用了分栏布局，包括一个左侧边栏和一个右侧边栏，以及一个中央面板。
左侧边栏是用于管理系统助手的区域，允许用户创建、编辑和删除系统助手。
右侧边栏显示了每个助手的聊天记录，并且可以根据用户选择的助手动态加载相应的聊天记录。
中央面板则用于展示选定助手的实时对话界面，可能包含一个消息输入框以及用于加载历史对话记录的功能。 -->
  <NLayout has-sider sider-placement="left" class="chat-layout h-full rounded-2xl">
    <NLayoutSider
      v-model:collapsed="isAssistantSidebarCollapsed"
      :position="isCompact ? 'absolute' : 'static'"
      class="z-10!"
      :collapse-mode="isCompact ? 'width' : 'transform'"
      :collapsed-width="0"
      :width="siderWidth"
      :native-scrollbar="true"
      show-trigger="arrow-circle"
    >
      <AssistantSidebar />
    </NLayoutSider>
    <NLayoutContent>
      <NLayout has-sider sider-placement="right" class="h-full">
        <NLayoutContent content-class="p-4">
          <ChatPanel />
        </NLayoutContent>
        <NLayoutSider
          v-model:collapsed="isHistorySidebarCollapsed"
          :position="isCompact ? 'absolute' : 'static'"
          class="z-10!"
          :class="{ 'left-auto! right-0': isCompact }"
          :collapse-mode="isCompact ? 'width' : 'transform'"
          :collapsed-width="0"
          :width="siderWidth"
          :native-scrollbar="true"
          show-trigger="arrow-circle"
        >
          <ChatHistorySidebar />
        </NLayoutSider>
      </NLayout>
    </NLayoutContent>
  </NLayout>
</template>

<style scoped>

</style>
