<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import type { Automation } from "../types";
import { renderIcon } from "@celeris/vue";
import { useChat } from "../useChat";
import AutomationForm from "./AutomationForm.vue";

const { t } = useI18n();
const dialog = useDialog();
const { automations, deleteAutomation, getSkill, startConversation, send } = useChat();

const options = computed<DropdownOption[]>(() => [
  { key: "run", label: t("chat.runNow"), icon: renderIcon("icon-[ca--arrow-up]") },
  { key: "edit", label: t("common.edit"), icon: renderIcon("icon-[ca--edit]") },
  { key: "delete", label: t("common.delete"), icon: renderIcon("icon-[ca--trash]") },
]);

const isFormOpen = ref(false);
const editedAutomation = ref<Automation>();

function openForm(automation?: Automation) {
  editedAutomation.value = automation;
  isFormOpen.value = true;
}

const actions: Record<string, (automation: Automation) => void> = {
  run: ({ prompt, skillId }) => {
    startConversation();
    send({ text: prompt, skillId, attachments: [] });
  },
  edit: openForm,
  delete: ({ id }) => {
    dialog.error({
      title: t("chat.deleteAutomation"),
      showIcon: false,
      content: t("chat.deleteHint"),
      positiveText: t("common.delete"),
      negativeText: t("common.cancel"),
      onPositiveClick: () => deleteAutomation(id),
    });
  },
};

function describe({ skillId, frequency, time }: Automation): string {
  return [`${t(`chat.frequencies.${frequency}`)} ${time}`, getSkill(skillId)?.name].filter(Boolean).join(" · ");
}
</script>

<template>
  <div class="overflow-y-auto">
    <div class="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-6">
      <NButton type="primary" class="self-start" @click="openForm()">
        <template #icon>
          <CAIcon icon="icon-[ca--plus]" class="text-base!" />
        </template>
        {{ t("chat.createAutomation") }}
      </NButton>
      <ul v-if="automations.length" class="divide-y divide-border border-y border-border">
        <li v-for="automation in automations" :key="automation.id" class="flex items-center gap-3 py-3">
          <CAIcon icon="icon-[ca--clock]" class="text-muted-foreground" />
          <div class="min-w-0 flex-1">
            <p class="truncate">
              {{ automation.prompt }}
            </p>
            <p class="truncate text-sm text-muted-foreground tabular-nums">
              {{ describe(automation) }}
            </p>
          </div>
          <NSwitch v-model:value="automation.isEnabled" :aria-label="automation.prompt" />
          <NDropdown :options="options" trigger="click" placement="bottom-end" @select="(key: string) => actions[key](automation)">
            <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" tooltip-disabled />
          </NDropdown>
        </li>
      </ul>
      <NEmpty v-else :description="t('chat.noAutomations')" class="py-16" />
    </div>
    <AutomationForm v-model:show="isFormOpen" :automation="editedAutomation" />
  </div>
</template>
