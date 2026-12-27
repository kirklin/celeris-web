<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import type { ChatContextInjectionKey } from "~/pages/chat/chatContext";
import { renderIcon } from "@celeris/components";
import ActionIcon from "~/component/ActionIcon/src/ActionIcon.vue";
import { chatContextInjectionKey } from "~/pages/chat/chatContext";

const { selectedAssistantRef } = inject<ChatContextInjectionKey>(chatContextInjectionKey)!;
const { t } = useI18n();
const TrashIcon = "carbon:trash-can";
const MenuHorizontalIcon = "carbon:overflow-menu-horizontal";
const SHARE_ICON = "tabler:share";
const ExportIcon = "tabler:download";
const menuOptions = computed<DropdownOption[]>(() => [
  {
    label: t("page.chat.exportSession"),
    key: "Export",
    icon: renderIcon(ExportIcon),
  },
  {
    label: t("common.delete"),
    key: "Delete",
    icon: renderIcon(TrashIcon),
  },
]);
</script>

<template>
  <div class="chat-panel-toolbar flex grow items-center sticky backdrop-blur pb-2">
    <div class="assistant flex items-center grow min-w-0">
      <div
        class="flex items-center mr-2"
        :class="{ 'state-online': selectedAssistantRef.id === '0' }"
      >
        <NAvatar round size="large" :src="selectedAssistantRef.avatar" />
      </div>
      <div class="info flex flex-col min-w-0">
        <div class="name font-bold">
          {{ selectedAssistantRef.name }}
        </div>
        <div class="description truncate" :title="selectedAssistantRef.description">
          {{ selectedAssistantRef.description }}
        </div>
      </div>
    </div>

    <div class="actions-groups flex items-center gap-4 opacity-80 mr-4">
      <ActionIcon :tooltip-text="t('common.share')" :icon="SHARE_ICON" :size="20" transparent />
    </div>
    <div class="menu-options flex justify-center opacity-80">
      <NDropdown :options="menuOptions">
        <ActionIcon :icon="MenuHorizontalIcon" :size="20" transparent />
      </NDropdown>
    </div>
  </div>
</template>

<style scoped>
.chat-panel-toolbar {
  position: sticky;
  top: 0;
  left: 0;
  backdrop-filter: blur(15px);
  width: 100%;
  max-width: 100%;
  z-index: 10;
}
</style>
