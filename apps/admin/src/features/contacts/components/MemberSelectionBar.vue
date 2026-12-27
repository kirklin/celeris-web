<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import { useOrganizationStore } from "~/stores/organization";
import { useMemberChanges } from "../useMemberChanges";

const { memberIds } = defineProps<{
  memberIds: string[];
}>();

const emit = defineEmits<{
  clear: [];
}>();

const { t } = useI18n();
const organizationStore = useOrganizationStore();
const { changeStatus, changeDepartment, confirmRemove } = useMemberChanges();

const departmentOptions = computed<DropdownOption[]>(() => organizationStore.departments.map(({ id, name }) => ({ key: id, label: name })));

async function move(departmentId: string) {
  await changeDepartment(memberIds, departmentId);
  emit("clear");
}

async function suspend() {
  await changeStatus(memberIds, "suspended");
  emit("clear");
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-1 gap-y-1 rounded-lg bg-primary-soft py-1.5 pr-1.5 pl-3">
    <span class="mr-auto">{{ t("contacts.members.selected", { count: memberIds.length }) }}</span>
    <NDropdown :options="departmentOptions" trigger="click" scrollable class="max-h-72" @select="move">
      <NButton quaternary size="small">
        {{ t("contacts.members.move") }}
      </NButton>
    </NDropdown>
    <NButton quaternary size="small" @click="suspend">
      {{ t("contacts.members.suspend") }}
    </NButton>
    <NButton quaternary size="small" @click="confirmRemove(memberIds, () => emit('clear'))">
      {{ t("common.remove") }}
    </NButton>
    <CAIconButton :label="t('contacts.members.clearSelection')" icon="icon-[ca--close]" class="size-7!" @click="emit('clear')" />
  </div>
</template>
