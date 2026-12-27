<script setup lang="ts">
import type { Member } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";
import { useOpenConversation } from "../useOpenConversation";
import MemberStatusText from "./MemberStatusText.vue";

const { memberId } = defineProps<{
  memberId: string;
}>();

defineEmits<{
  edit: [member: Member];
}>();

const { t } = useI18n();
const organizationStore = useOrganizationStore();
const { openMemberConversation } = useOpenConversation();

const member = computed(() => organizationStore.getMember(memberId));
const groupNames = computed(() => organizationStore.groups.filter(({ memberIds }) => memberIds.includes(memberId)).map(({ name }) => name));

const items = computed(() => {
  if (!member.value) {
    return [];
  }
  const { departmentId, managerId, email, phone, city, employmentType, joinedAt } = member.value;
  return [
    { label: t("contacts.members.department"), value: organizationStore.getDepartmentName(departmentId) },
    { label: t("contacts.members.manager"), value: organizationStore.getMemberName(managerId) },
    { label: t("contacts.members.email"), value: email },
    { label: t("contacts.members.phone"), value: phone },
    { label: t("contacts.members.city"), value: city },
    { label: t("contacts.members.employmentType"), value: t(`contacts.members.employmentTypes.${employmentType}`) },
    { label: t("contacts.members.joinedAt"), value: joinedAt },
    { label: t("contacts.groups.title"), value: groupNames.value.join(t("contacts.nameSeparator")) },
  ];
});
</script>

<template>
  <NDrawerContent v-if="member" :title="t('contacts.members.detail')" closable>
    <div class="mb-5 flex items-center gap-4">
      <NameAvatar :name="member.name" :size="56" />
      <div class="min-w-0 flex-1">
        <h3 class="truncate text-lg font-medium">
          {{ member.name }}
        </h3>
        <p class="truncate text-muted-foreground">
          {{ member.title }}
        </p>
      </div>
      <MemberStatusText :status="member.status" class="self-start text-sm" />
    </div>
    <InfoList :items="items" />
    <template #footer>
      <div class="flex w-full gap-3">
        <NButton class="flex-1" @click="$emit('edit', member)">
          {{ t("common.edit") }}
        </NButton>
        <NButton v-if="member.id !== organizationStore.currentMember?.id" type="primary" class="flex-1" @click="openMemberConversation(member.id)">
          {{ t("contacts.sendMessage") }}
        </NButton>
      </div>
    </template>
  </NDrawerContent>
</template>
