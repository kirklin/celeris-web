<script setup lang="ts">
import type { OrganizationSettings } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";
import { useSaveSettings } from "../useSaveSettings";

const { settings } = defineProps<{
  settings: OrganizationSettings;
}>();

const { t } = useI18n();
const dialog = useDialog();
const organizationStore = useOrganizationStore();
const { isSaving, save } = useSaveSettings();

// Someone who left the organization is no admin any more
// 已离开组织的成员不再是管理员
const admins = computed(() => settings.adminIds.flatMap(id => organizationStore.getMember(id) ?? []));
const candidates = computed(() => organizationStore.members.filter(({ id, status }) => status === "active" && !settings.adminIds.includes(id)));

const isDialogOpen = ref(false);
const newAdminIds = ref<string[]>([]);

function openDialog() {
  newAdminIds.value = [];
  isDialogOpen.value = true;
}

async function addAdmins() {
  if (await save({ adminIds: [...settings.adminIds, ...newAdminIds.value] })) {
    isDialogOpen.value = false;
  }
}

function confirmRemove(id: string) {
  dialog.warning({
    title: t("organization.admins.removeTitle", { name: organizationStore.getMemberName(id) }),
    showIcon: false,
    content: t("organization.admins.removeHint"),
    positiveText: t("common.remove"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => save({ adminIds: settings.adminIds.filter(adminId => adminId !== id) }),
  });
}
</script>

<template>
  <PageSection :title="t('organization.admins.title')" :description="t('organization.admins.hint')">
    <template #extra>
      <NButton type="primary" @click="openDialog">
        <template #icon>
          <CAIcon icon="icon-[ca--plus]" class="text-base!" />
        </template>
        {{ t("organization.admins.add") }}
      </NButton>
    </template>

    <ul class="divide-y divide-border">
      <li v-for="{ id, name, title, departmentId } in admins" :key="id" class="flex items-center gap-3 py-3 last:pb-0">
        <NameAvatar :name="name" :size="36" />
        <div class="min-w-0 flex-1">
          <p class="truncate">
            {{ name }}
          </p>
          <p class="truncate text-sm text-muted-foreground">
            {{ organizationStore.getDepartmentName(departmentId) }} · {{ title }}
          </p>
        </div>
        <!-- The first one owns the organization and can't be removed. 第一位是组织的所有者，不能移除 -->
        <span v-if="id === settings.adminIds[0]" class="text-sm text-muted-foreground">{{ t("organization.admins.owner") }}</span>
        <NButton v-else quaternary size="small" @click="confirmRemove(id)">
          {{ t("common.remove") }}
        </NButton>
      </li>
    </ul>

    <NModal v-model:show="isDialogOpen" preset="card" :title="t('organization.admins.add')" class="w-[min(28rem,calc(100vw-2rem))]!">
      <form @submit.prevent="addAdmins">
        <MemberSelect v-model:value="newAdminIds" :members="candidates" is-multiple />
        <div class="mt-6 flex justify-end gap-3">
          <NButton @click="isDialogOpen = false">
            {{ t("common.cancel") }}
          </NButton>
          <NButton type="primary" attr-type="submit" :disabled="!newAdminIds.length" :loading="isSaving">
            {{ t("common.confirm") }}
          </NButton>
        </div>
      </form>
    </NModal>
  </PageSection>
</template>
