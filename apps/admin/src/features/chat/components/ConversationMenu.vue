<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import type { Conversation } from "../types";
import { renderIcon } from "@celeris/vue";
import { NInput } from "naive-ui";
import { downloadText, formatConversation } from "../exportConversation";
import { useChat } from "../useChat";

const props = defineProps<{
  conversation: Conversation;
}>();

const { t } = useI18n();
const dialog = useDialog();
const { copy } = useCopy();
const { assistants, renameConversation, deleteConversation } = useChat();

const isOpen = ref(false);
const options = computed<DropdownOption[]>(() => [
  { key: "rename", label: t("common.rename"), icon: renderIcon("icon-[tabler--pencil]") },
  { key: "copy", label: t("common.copy"), icon: renderIcon("icon-[tabler--copy]") },
  { key: "export", label: t("chat.export"), icon: renderIcon("icon-[tabler--download]") },
  { key: "delete", label: t("common.delete"), icon: renderIcon("icon-[tabler--trash]") },
]);

const actions: Record<string, () => void> = {
  rename: openRenameDialog,
  copy: () => copy(getText()),
  export: () => downloadText(`${props.conversation.title}.txt`, getText()),
  delete: openDeleteDialog,
};

function getText(): string {
  const { name } = assistants.value.find(({ id }) => id === props.conversation.assistantId)!;
  return formatConversation(props.conversation, { me: t("chat.me"), assistant: name });
}

function openRenameDialog() {
  const { id, title } = props.conversation;
  const newTitle = ref(title);
  dialog.create({
    title: t("chat.renameConversation"),
    showIcon: false,
    content: () => h(NInput, {
      "value": newTitle.value,
      "maxlength": 40,
      "autofocus": true,
      "aria-label": t("chat.renameConversation"),
      "onUpdate:value": (value: string) => {
        newTitle.value = value;
      },
    }),
    positiveText: t("common.save"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => renameConversation(id, newTitle.value.trim() || title),
  });
}

function openDeleteDialog() {
  dialog.error({
    title: t("chat.deleteConversation"),
    showIcon: false,
    content: t("chat.deleteConversationHint"),
    positiveText: t("common.delete"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => deleteConversation(props.conversation.id),
  });
}
</script>

<template>
  <NDropdown v-model:show="isOpen" :options="options" trigger="click" placement="bottom-end" @select="(key: string) => actions[key]()">
    <CAIconButton :label="t('chat.more')" icon="icon-[tabler--dots]" :tooltip-disabled="isOpen" />
  </NDropdown>
</template>
