<script setup lang="ts">
import type { Group } from "@celeris/api/model";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";
import { useJoinGroup } from "../useJoinGroup";
import { useOpenConversation } from "../useOpenConversation";

const { groupId } = defineProps<{
  groupId: string;
}>();

const emit = defineEmits<{
  edit: [group: Group];
  closed: [];
}>();

const { t } = useI18n();
const dialog = useDialog();
const messageStore = useMessageStore();
const organizationStore = useOrganizationStore();
const { openGroupConversation } = useOpenConversation();
const { isJoining, join } = useJoinGroup();

const group = computed(() => organizationStore.groups.find(({ id }) => id === groupId));
const members = computed(() => group.value?.memberIds.flatMap(id => organizationStore.getMember(id) ?? []) ?? []);
const userId = computed(() => organizationStore.currentMember?.id ?? "");
const isOwner = computed(() => group.value?.ownerId === userId.value);
const isMember = computed(() => Boolean(group.value?.memberIds.includes(userId.value)));

const items = computed(() => group.value
  ? [
      { label: t("contacts.groups.owner"), value: organizationStore.getMemberName(group.value.ownerId) },
      { label: t("contacts.groups.visibility"), value: t(group.value.isPublic ? "contacts.groups.public" : "contacts.groups.private") },
      { label: t("contacts.groups.createdAt"), value: group.value.createdAt },
    ]
  : []);

function confirmDisband() {
  dialog.error({
    title: t("contacts.groups.disbandTitle", { name: group.value!.name }),
    showIcon: false,
    content: t("contacts.groups.disbandHint"),
    positiveText: t("contacts.groups.disband"),
    negativeText: t("common.cancel"),
    onPositiveClick: async () => {
      await organizationStore.removeGroup(groupId);
      messageStore.remove(groupId);
      emit("closed");
    },
  });
}
</script>

<template>
  <NDrawerContent v-if="group" :title="t('contacts.groups.detail')" closable>
    <div class="mb-5 flex items-center gap-4">
      <NameAvatar :name="group.name" :size="56" is-group />
      <div class="min-w-0 flex-1">
        <h3 class="truncate text-lg font-medium">
          {{ group.name }}
        </h3>
        <p class="text-sm text-muted-foreground">
          {{ group.description || t("contacts.groups.noDescription") }}
        </p>
      </div>
    </div>
    <InfoList :items="items" />

    <h3 class="mt-6 mb-2 font-medium">
      {{ t("contacts.members.title") }}
      <span class="font-normal text-muted-foreground">{{ members.length }}</span>
    </h3>
    <ul>
      <li v-for="{ id, name, title } in members" :key="id" class="flex items-center gap-3 py-1.5">
        <NameAvatar :name="name" />
        <span class="min-w-0 flex-1">
          <span class="block truncate">{{ name }}</span>
          <span class="block truncate text-sm text-muted-foreground">{{ title }}</span>
        </span>
        <span v-if="id === group.ownerId" class="text-sm text-muted-foreground">{{ t("contacts.groups.owner") }}</span>
      </li>
    </ul>

    <template #footer>
      <div class="flex w-full gap-3">
        <template v-if="isOwner">
          <NButton type="error" secondary @click="confirmDisband">
            {{ t("contacts.groups.disband") }}
          </NButton>
          <NButton class="flex-1" @click="$emit('edit', group)">
            {{ t("common.edit") }}
          </NButton>
        </template>
        <NButton v-if="isMember" type="primary" class="flex-1" @click="openGroupConversation(group.id)">
          {{ t("contacts.sendMessage") }}
        </NButton>
        <NButton v-else type="primary" class="flex-1" :disabled="!group.isPublic" :loading="isJoining" @click="join(group)">
          {{ t(group.isPublic ? "contacts.groups.join" : "contacts.groups.inviteOnly") }}
        </NButton>
      </div>
    </template>
  </NDrawerContent>
</template>
