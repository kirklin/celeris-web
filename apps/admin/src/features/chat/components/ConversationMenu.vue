<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import type { Conversation } from "../types";
import { renderIcon } from "@celeris/vue";
import { downloadText, formatConversation } from "../exportConversation";
import { useChat } from "../useChat";
import { useNameDialog } from "../useNameDialog";

const { conversation } = defineProps<{
  conversation: Conversation;
}>();

const { t } = useI18n();
const dialog = useDialog();
const openNameDialog = useNameDialog();
const { projects, changeConversation, deleteConversation } = useChat();

const isOpen = ref(false);
const projectOptions = computed<DropdownOption[]>(() => [
  ...projects.value.filter(({ id }) => id !== conversation.projectId).map(({ id, name }) => ({ key: id, label: name })),
  ...(conversation.projectId ? [{ key: "none", label: t("chat.removeFromProject") }] : []),
]);
const options = computed<DropdownOption[]>(() => [
  { key: "pin", label: t(conversation.isPinned ? "chat.unpin" : "chat.pin"), icon: renderIcon(conversation.isPinned ? "icon-[ca--pin-filled]" : "icon-[ca--pin]") },
  { key: "rename", label: t("common.rename"), icon: renderIcon("icon-[ca--edit]") },
  { key: "move", label: t("chat.moveToProject"), icon: renderIcon("icon-[ca--folder]"), show: projectOptions.value.length > 0, children: projectOptions.value },
  { key: "export", label: t("chat.export"), icon: renderIcon("icon-[ca--download]") },
  { key: "delete", label: t("common.delete"), icon: renderIcon("icon-[ca--trash]") },
]);

const actions: Record<string, () => void> = {
  pin: () => changeConversation(conversation.id, { isPinned: !conversation.isPinned }),
  rename: () => openNameDialog({ title: t("chat.renameTask"), value: conversation.title, save: title => changeConversation(conversation.id, { title }) }),
  export: () => downloadText(`${conversation.title}.md`, formatConversation(conversation, { me: t("chat.me"), assistant: t("chat.title") })),
  delete: openDeleteDialog,
  none: () => changeConversation(conversation.id, { projectId: undefined }),
};

// Whatever is no action is the ID of a project
// 不属于以上操作的键名即为项目 id
function handleSelect(key: string) {
  if (actions[key]) {
    actions[key]();
  } else {
    changeConversation(conversation.id, { projectId: key });
  }
}

function openDeleteDialog() {
  dialog.error({
    title: t("chat.deleteTask"),
    showIcon: false,
    content: t("chat.deleteHint"),
    positiveText: t("common.delete"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => deleteConversation(conversation.id),
  });
}
</script>

<template>
  <NDropdown v-model:show="isOpen" :options="options" trigger="click" placement="bottom-end" @select="handleSelect">
    <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" :tooltip-disabled="isOpen" />
  </NDropdown>
</template>
