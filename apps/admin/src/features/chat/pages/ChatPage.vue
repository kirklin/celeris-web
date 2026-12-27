<script setup lang="ts">
import AutomationsView from "../components/AutomationsView.vue";
import ChatComposer from "../components/ChatComposer.vue";
import ChatHeader from "../components/ChatHeader.vue";
import ChatHome from "../components/ChatHome.vue";
import ChatMessages from "../components/ChatMessages.vue";
import ChatSidebar from "../components/ChatSidebar.vue";
import LibraryView from "../components/LibraryView.vue";
import SkillsView from "../components/SkillsView.vue";
import { provideChat } from "../useChat";

const { conversation, view, startConversation } = provideChat();

// Below this width the sidebar opens as a drawer
// 屏幕较窄时，侧边栏以抽屉形式打开
const isWide = useMediaQuery("(min-width: 1024px)");
const isSidebarOpen = ref(true);
const isDrawerOpen = ref(false);

function toggleSidebar() {
  const isOpen = isWide.value ? isSidebarOpen : isDrawerOpen;
  isOpen.value = !isOpen.value;
}

// Another page may ask for a skill. This page is kept, so it looks again every time it is opened
// 其他页面可以指定技能。本页面会被缓存，因此每次打开时都要重新读取
function startFromLink() {
  const { skill } = useEntryState<{ skill: string }>();
  if (skill) {
    startConversation({ skillId: skill });
  }
}
startFromLink();
onActivated(startFromLink);
</script>

<template>
  <!-- Two panels: the tasks and what belongs to them, then the one that is open -->
  <!-- 两块面板：左侧为任务及相关内容，右侧为当前打开的内容 -->
  <div class="flex h-full gap-2 bg-frame">
    <ChatSidebar v-if="isWide && isSidebarOpen" class="w-64 shrink-0 rounded-xl bg-panel" />
    <NDrawer v-if="!isWide" v-model:show="isDrawerOpen" placement="left" :width="280">
      <ChatSidebar @selected="isDrawerOpen = false" />
    </NDrawer>

    <div class="flex min-w-0 flex-1 flex-col rounded-xl bg-panel">
      <ChatHeader @toggle-sidebar="toggleSidebar" />
      <template v-if="view === 'chat'">
        <ChatMessages v-if="conversation" :key="conversation.id" class="min-h-0 flex-1" />
        <ChatHome v-else class="min-h-0 flex-1" />
        <ChatComposer class="mx-auto w-full max-w-3xl shrink-0 px-4 pb-4" />
      </template>
      <AutomationsView v-else-if="view === 'automations'" class="min-h-0 flex-1" />
      <SkillsView v-else-if="view === 'skills'" class="min-h-0 flex-1" />
      <LibraryView v-else class="min-h-0 flex-1" />
    </div>
  </div>
</template>
