<script setup lang="ts">
import type { InputInst } from "naive-ui";
import type { ChatView } from "../useChat";
import { useChat } from "../useChat";
import { useNameDialog } from "../useNameDialog";
import ConversationItem from "./ConversationItem.vue";
import ProjectItem from "./ProjectItem.vue";

const emit = defineEmits<{
  // Something was chosen, a drawer around it can close
  // 用户已选择内容，外层的抽屉可以关闭
  selected: [];
}>();

const { t } = useI18n();
const openNameDialog = useNameDialog();
const { conversations, conversation: selected, view, projects, saveProject, openConversation, startConversation } = useChat();

const pages: { view: ChatView; label: string; icon: string }[] = [
  { view: "chat", label: "chat.newTask", icon: "icon-[ca--compose]" },
  { view: "automations", label: "chat.automation", icon: "icon-[ca--clock]" },
  { view: "skills", label: "chat.pluginsAndSkills", icon: "icon-[ca--layers]" },
  { view: "library", label: "chat.libraryTitle", icon: "icon-[ca--book]" },
];

const isSearching = ref(false);
const keyword = ref("");
const searchRef = useTemplateRef<InputInst>("search");

function toggleSearch() {
  isSearching.value = !isSearching.value;
  keyword.value = "";
  nextTick(() => searchRef.value?.focus());
}

// The one with the latest message comes first
// 最近有消息的任务排在前面
const sorted = computed(() => [...conversations.value].sort((a, b) => b.messages.at(-1)!.date - a.messages.at(-1)!.date));
const results = computed(() => sorted.value.filter(({ title }) => title.toLowerCase().includes(keyword.value.trim().toLowerCase())));
const pinned = computed(() => sorted.value.filter(({ isPinned }) => isPinned));
const recents = computed(() => sorted.value.filter(({ isPinned, projectId }) => !isPinned && !projectId));

function isCurrent(name: ChatView): boolean {
  return view.value === name && !(name === "chat" && selected.value);
}

function openView(name: ChatView) {
  if (name === "chat") {
    startConversation();
  } else {
    view.value = name;
  }
  emit("selected");
}

function open(id: string) {
  openConversation(id);
  emit("selected");
}

function startInProject(projectId: string) {
  startConversation({ projectId });
  emit("selected");
}
</script>

<template>
  <aside class="flex h-full flex-col">
    <header class="flex h-14 shrink-0 items-center justify-between pr-3 pl-4">
      <h2 class="text-base font-medium">
        {{ t("chat.title") }}
      </h2>
      <CAIconButton :label="t('chat.searchTask')" icon="icon-[ca--search]" :aria-pressed="isSearching" @click="toggleSearch" />
    </header>
    <NInput v-if="isSearching" ref="search" v-model:value="keyword" :placeholder="t('chat.searchTask')" clearable size="small" class="mx-3 mb-2 w-auto!" @keydown.esc="toggleSearch" />

    <NScrollbar class="min-h-0 flex-1" content-class="flex flex-col gap-3 px-2 pb-3">
      <template v-if="keyword.trim()">
        <ul v-if="results.length">
          <ConversationItem v-for="item in results" :key="item.id" :conversation="item" @open="open(item.id)" />
        </ul>
        <NEmpty v-else :description="t('common.noResults')" class="py-8" />
      </template>
      <template v-else>
        <nav class="flex flex-col">
          <button
            v-for="page in pages"
            :key="page.view"
            type="button"
            class="flex h-9 items-center gap-2.5 rounded-lg px-2 text-left transition-colors"
            :class="isCurrent(page.view) ? 'bg-primary-soft text-link' : 'hover:bg-hover'"
            :aria-current="isCurrent(page.view)"
            @click="openView(page.view)"
          >
            <CAIcon :icon="page.icon" />
            {{ t(page.label) }}
          </button>
        </nav>
        <section v-if="pinned.length">
          <h3 class="px-2 pb-1 text-xs text-subtle-foreground">
            {{ t("chat.pinned") }}
          </h3>
          <ul>
            <ConversationItem v-for="item in pinned" :key="item.id" :conversation="item" @open="open(item.id)" />
          </ul>
        </section>
        <section>
          <h3 class="px-2 pb-1 text-xs text-subtle-foreground">
            {{ t("chat.project") }}
          </h3>
          <ul>
            <ProjectItem v-for="project in projects" :key="project.id" :project="project" :conversations="sorted.filter(item => item.projectId === project.id && !item.isPinned)" @open="open" @start="startInProject(project.id)" />
          </ul>
          <button type="button" class="flex h-9 w-full items-center gap-2.5 rounded-lg px-2 text-left text-muted-foreground transition-colors hover:bg-hover" @click="openNameDialog({ title: t('chat.createProject'), save: name => saveProject(name) })">
            <CAIcon icon="icon-[ca--plus]" />
            {{ t("chat.createProject") }}
          </button>
        </section>
        <section v-if="recents.length">
          <h3 class="px-2 pb-1 text-xs text-subtle-foreground">
            {{ t("chat.recent") }}
          </h3>
          <ul>
            <ConversationItem v-for="item in recents" :key="item.id" :conversation="item" @open="open(item.id)" />
          </ul>
        </section>
      </template>
    </NScrollbar>
  </aside>
</template>
