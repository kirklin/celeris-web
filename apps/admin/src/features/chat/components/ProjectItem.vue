<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import type { Conversation, Project } from "../types";
import { renderIcon } from "@celeris/vue";
import { useChat } from "../useChat";
import { useNameDialog } from "../useNameDialog";
import ConversationItem from "./ConversationItem.vue";

const { project, conversations } = defineProps<{
  project: Project;
  conversations: Conversation[];
}>();

const emit = defineEmits<{
  open: [conversationId: string];
  start: [];
}>();

const { t } = useI18n();
const dialog = useDialog();
const openNameDialog = useNameDialog();
const { saveProject, deleteProject } = useChat();

const isOpen = ref(true);
const isMenuOpen = ref(false);
const options = computed<DropdownOption[]>(() => [
  { key: "start", label: t("chat.newTask"), icon: renderIcon("icon-[ca--compose]") },
  { key: "rename", label: t("common.rename"), icon: renderIcon("icon-[ca--edit]") },
  { key: "delete", label: t("common.delete"), icon: renderIcon("icon-[ca--trash]") },
]);

const actions: Record<string, () => void> = {
  start: () => emit("start"),
  rename: () => openNameDialog({ title: t("chat.renameProject"), value: project.name, save: name => saveProject(name, project.id) }),
  delete: () => {
    dialog.error({
      title: t("chat.deleteProject", { name: project.name }),
      showIcon: false,
      content: t("chat.deleteProjectHint"),
      positiveText: t("common.delete"),
      negativeText: t("common.cancel"),
      onPositiveClick: () => deleteProject(project.id),
    });
  },
};
</script>

<template>
  <li>
    <div class="group flex items-center rounded-lg pr-1 transition-colors hover:bg-hover">
      <button type="button" class="flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 text-left" :aria-expanded="isOpen" @click="isOpen = !isOpen">
        <CAIcon icon="icon-[ca--folder]" class="text-muted-foreground" />
        <span class="truncate">{{ project.name }}</span>
        <CAIcon icon="icon-[ca--chevron-right]" class="-ml-1 text-sm! text-subtle-foreground transition-transform" :class="{ 'rotate-90': isOpen }" />
      </button>
      <span class="hidden group-focus-within:flex group-hover:flex pointer-coarse:flex">
        <NDropdown v-model:show="isMenuOpen" :options="options" trigger="click" placement="bottom-end" @select="(key: string) => actions[key]()">
          <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" :tooltip-disabled="isMenuOpen" />
        </NDropdown>
      </span>
    </div>
    <ul v-if="isOpen && conversations.length" class="pl-4">
      <ConversationItem v-for="conversation in conversations" :key="conversation.id" :conversation="conversation" @open="emit('open', conversation.id)" />
    </ul>
  </li>
</template>
