<script setup lang="ts">
import type { Member } from "@celeris/api/model";
import type { DropdownOption } from "naive-ui";
import { renderIcon } from "@celeris/vue";
import { useOrganizationStore } from "~/stores/organization";
import { useMemberChanges } from "../useMemberChanges";
import { useOpenConversation } from "../useOpenConversation";

const { member } = defineProps<{
  member: Member;
}>();

const emit = defineEmits<{
  edit: [];
}>();

const { t } = useI18n();
const { currentMember } = useOrganizationStore();
const { openMemberConversation } = useOpenConversation();
const { changeStatus, confirmRemove } = useMemberChanges();

const isOpen = ref(false);
const isSelf = computed(() => member.id === currentMember?.id);
const isSuspended = computed(() => member.status === "suspended");

const options = computed<DropdownOption[]>(() => [
  { key: "edit", label: t("common.edit"), icon: renderIcon("icon-[ca--edit]") },
  ...(isSelf.value
    ? []
    : [
        { key: "status", label: t(isSuspended.value ? "contacts.members.restore" : "contacts.members.suspend"), icon: renderIcon(isSuspended.value ? "icon-[ca--check]" : "icon-[ca--lock]") },
        { key: "remove", label: t("common.remove"), icon: renderIcon("icon-[ca--trash]") },
      ]),
]);

const actions: Record<string, () => void> = {
  edit: () => emit("edit"),
  status: () => changeStatus([member.id], isSuspended.value ? "active" : "suspended"),
  remove: () => confirmRemove([member.id]),
};
</script>

<template>
  <span class="flex justify-end">
    <CAIconButton :label="t('contacts.sendMessage')" icon="icon-[ca--chat]" :disabled="isSelf" :class="{ invisible: isSelf }" @click="openMemberConversation(member.id)" />
    <NDropdown v-model:show="isOpen" :options="options" trigger="click" placement="bottom-end" @select="(key: string) => actions[key]()">
      <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" :tooltip-disabled="isOpen" />
    </NDropdown>
  </span>
</template>
