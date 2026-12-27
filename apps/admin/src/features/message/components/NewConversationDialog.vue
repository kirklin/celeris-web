<script setup lang="ts">
import { createLocalId } from "~/shared/createLocalId";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";

const isShown = defineModel<boolean>("show", { required: true });

const { t } = useI18n();
const messageStore = useMessageStore();
const organizationStore = useOrganizationStore();

const memberIds = ref<string[]>([]);
const groupName = ref("");
const isSaving = ref(false);

const members = computed(() => organizationStore.members.filter(({ id, status }) => id !== organizationStore.currentMember?.id && status !== "suspended"));
// Two people talk, three or more are a group
// 两个人是单聊，三个人及以上是群组
const isGroup = computed(() => memberIds.value.length > 1);
const defaultGroupName = computed(() => [organizationStore.currentMember?.id, ...memberIds.value]
  .slice(0, 4)
  .map(id => organizationStore.getMemberName(id))
  .join(t("message.nameSeparator")));

watch(isShown, () => {
  memberIds.value = [];
  groupName.value = "";
});

async function handleSubmit() {
  if (!isGroup.value) {
    messageStore.openMember(memberIds.value[0]);
    isShown.value = false;
    return;
  }
  isSaving.value = true;
  try {
    const { id: ownerId } = organizationStore.currentMember!;
    const { id } = await organizationStore.saveGroup({
      name: groupName.value.trim() || defaultGroupName.value,
      description: "",
      isPublic: false,
      ownerId,
      memberIds: [ownerId, ...memberIds.value],
    });
    messageStore.openGroup(id);
    messageStore.receive(id, { id: createLocalId(), isMine: false, sentAt: Date.now(), content: { type: "system", text: t("message.groupCreated") } });
    isShown.value = false;
  } finally {
    isSaving.value = false;
  }
}
</script>

<template>
  <NModal v-model:show="isShown" preset="card" :title="t('message.newConversation')" class="w-[min(28rem,calc(100vw-2rem))]!">
    <NForm @submit.prevent="handleSubmit">
      <NFormItem :label="t('message.members')" :feedback="isGroup ? undefined : t('message.membersHint')">
        <MemberSelect v-model:value="memberIds" :members="members" is-multiple />
      </NFormItem>
      <NFormItem v-if="isGroup" :label="t('message.groupName')">
        <NInput v-model:value="groupName" :placeholder="defaultGroupName" :maxlength="30" />
      </NFormItem>
      <div class="mt-2 flex justify-end gap-3">
        <NButton @click="isShown = false">
          {{ t("common.cancel") }}
        </NButton>
        <NButton type="primary" attr-type="submit" :disabled="!memberIds.length" :loading="isSaving">
          {{ t(isGroup ? "message.createGroup" : "message.start") }}
        </NButton>
      </div>
    </NForm>
  </NModal>
</template>
