<script setup lang="ts">
import { createLocalId } from "~/shared/createLocalId";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";
import { useMessageView } from "../useMessageView";
import ConversationAvatar from "./ConversationAvatar.vue";
import FileCard from "./FileCard.vue";
import MemberPopover from "./MemberPopover.vue";

const { t } = useI18n();
const dialog = useDialog();
const messageStore = useMessageStore();
const organizationStore = useOrganizationStore();
const { current, members, getGroup, getName } = useMessageView();

const group = computed(() => current.value && getGroup(current.value));
const member = computed(() => current.value?.type === "direct" ? members.value[0] : undefined);
const isOwner = computed(() => group.value?.ownerId === organizationStore.currentMember?.id);
const files = computed(() => current.value?.messages.flatMap(({ id, content, isRecalled }) => content.type === "file" && !isRecalled ? { ...content, id } : []).toReversed() ?? []);

const contactItems = computed(() => member.value
  ? [
      { label: t("message.department"), value: organizationStore.getDepartmentName(member.value.departmentId) },
      { label: t("message.jobTitle"), value: member.value.title },
      { label: t("message.email"), value: member.value.email },
      { label: t("message.phone"), value: member.value.phone },
      { label: t("message.city"), value: member.value.city },
    ]
  : []);

// Announcement
// 群公告
const isEditing = ref(false);
const announcement = ref("");

function startEditing() {
  announcement.value = current.value?.announcement ?? "";
  isEditing.value = true;
}

function saveAnnouncement() {
  const { id } = current.value!;
  messageStore.change(id, { announcement: announcement.value.trim() || undefined });
  addNote(t("message.announcementChanged"));
  isEditing.value = false;
}

// Members
// 成员
const isAdding = ref(false);
const newMemberIds = ref<string[]>([]);
const candidates = computed(() => organizationStore.members.filter(({ id, status }) => status !== "suspended" && !members.value.some(item => item.id === id)));

async function addMembers() {
  const names = newMemberIds.value.map(id => organizationStore.getMemberName(id)).join(t("message.nameSeparator"));
  await organizationStore.saveGroup({ ...group.value!, memberIds: [...group.value!.memberIds, ...newMemberIds.value] });
  addNote(t("message.membersAdded", { names }));
  newMemberIds.value = [];
  isAdding.value = false;
}

function addNote(text: string) {
  messageStore.receive(current.value!.id, { id: createLocalId(), isMine: false, sentAt: Date.now(), content: { type: "system", text } });
}

watch(() => current.value?.id, () => {
  isEditing.value = false;
  isAdding.value = false;
});

function confirmLeave() {
  const { id, name } = group.value!;
  dialog.error({
    title: t(isOwner.value ? "message.disbandTitle" : "message.leaveTitle", { name }),
    showIcon: false,
    content: t(isOwner.value ? "message.disbandHint" : "message.leaveHint"),
    positiveText: t(isOwner.value ? "message.disband" : "message.leave"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => leave(id),
  });
}

async function leave(id: string) {
  if (isOwner.value) {
    await organizationStore.removeGroup(id);
  } else {
    await organizationStore.saveGroup({ ...group.value!, memberIds: group.value!.memberIds.filter(memberId => memberId !== organizationStore.currentMember?.id) });
  }
  messageStore.remove(id);
}
</script>

<template>
  <NScrollbar v-if="current" class="h-full">
    <div class="flex flex-col gap-5 p-4">
      <div class="flex items-center gap-3">
        <ConversationAvatar :conversation="current" :size="44" />
        <div class="min-w-0">
          <h2 class="truncate font-medium">
            {{ getName(current) }}
          </h2>
          <p v-if="group?.description" class="line-clamp-2 text-sm text-muted-foreground">
            {{ group.description }}
          </p>
        </div>
      </div>

      <InfoList v-if="member" :items="contactItems" class="[&_dt]:w-14" />

      <section v-if="group">
        <header class="mb-1 flex h-8 items-center justify-between">
          <h3 class="font-medium">
            {{ t("message.announcement") }}
          </h3>
          <CAIconButton v-if="!isEditing" :label="t('common.edit')" icon="icon-[ca--edit]" @click="startEditing" />
        </header>
        <template v-if="isEditing">
          <NInput v-model:value="announcement" type="textarea" :placeholder="t('message.announcementPlaceholder')" :autosize="{ minRows: 3, maxRows: 8 }" :maxlength="300" autofocus />
          <div class="mt-2 flex justify-end gap-2">
            <NButton size="small" @click="isEditing = false">
              {{ t("common.cancel") }}
            </NButton>
            <NButton size="small" type="primary" @click="saveAnnouncement">
              {{ t("common.save") }}
            </NButton>
          </div>
        </template>
        <p v-else class="wrap-anywhere whitespace-pre-wrap text-muted-foreground">
          {{ current.announcement || t("message.noAnnouncement") }}
        </p>
      </section>

      <section v-if="group">
        <header class="mb-2 flex h-8 items-center justify-between">
          <h3 class="font-medium">
            {{ t("message.members") }}
            <span class="font-normal text-muted-foreground">{{ members.length }}</span>
          </h3>
          <CAIconButton :label="t('message.addMembers')" icon="icon-[ca--user-plus]" @click="isAdding = !isAdding" />
        </header>
        <div v-if="isAdding" class="mb-3 flex items-start gap-2">
          <MemberSelect v-model:value="newMemberIds" :members="candidates" is-multiple class="min-w-0 flex-1" />
          <NButton type="primary" :disabled="!newMemberIds.length" @click="addMembers">
            {{ t("message.add") }}
          </NButton>
        </div>
        <ul class="grid grid-cols-5 gap-x-1 gap-y-3">
          <li v-for="{ id, name } in members.slice(0, 15)" :key="id" class="flex min-w-0 flex-col items-center gap-1">
            <MemberPopover :member-id="id">
              <NameAvatar :name="name" :size="36" />
            </MemberPopover>
            <span class="w-full truncate text-center text-xs text-muted-foreground" :title="name">{{ name }}</span>
          </li>
        </ul>
      </section>

      <section v-if="files.length">
        <h3 class="mb-2 font-medium">
          {{ t("message.files") }}
        </h3>
        <div class="flex flex-col gap-2">
          <FileCard v-for="file in files" :key="file.id" :name="file.name" :size="file.size" :url="file.url" class="w-full!" />
        </div>
      </section>

      <section class="flex flex-col gap-3 border-t border-border pt-4">
        <label class="flex items-center justify-between">
          {{ t("message.pin") }}
          <NSwitch :value="current.isPinned" size="small" @update:value="(isPinned: boolean) => messageStore.change(current!.id, { isPinned })" />
        </label>
        <label class="flex items-center justify-between">
          {{ t("message.mute") }}
          <NSwitch :value="current.isMuted" size="small" @update:value="(isMuted: boolean) => messageStore.change(current!.id, { isMuted })" />
        </label>
      </section>

      <NButton v-if="group" type="error" secondary @click="confirmLeave">
        {{ t(isOwner ? "message.disband" : "message.leave") }}
      </NButton>
    </div>
  </NScrollbar>
</template>
