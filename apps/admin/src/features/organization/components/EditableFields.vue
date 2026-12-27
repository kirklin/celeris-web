<script setup lang="ts">
import type { OrganizationSettings } from "@celeris/api/model";
import { useSaveSettings } from "../useSaveSettings";

type Profile = OrganizationSettings["profile"];

const { profile, fields } = defineProps<{
  title: string;
  profile: Profile;
  fields: { key: keyof Profile; label: string; isReadonly?: boolean }[];
}>();

const { t } = useI18n();
const { isSaving, save } = useSaveSettings();

const isEditing = ref(false);
const model = ref<Profile>({ ...profile });
const isComplete = computed(() => fields.every(({ key }) => model.value[key].trim()));

function startEditing() {
  model.value = { ...profile };
  isEditing.value = true;
}

async function handleSubmit() {
  if (isComplete.value && await save({ profile: model.value })) {
    isEditing.value = false;
  }
}
</script>

<template>
  <PageSection :title="title">
    <template #extra>
      <NButton v-if="!isEditing" size="small" secondary @click="startEditing">
        {{ t("common.edit") }}
      </NButton>
    </template>

    <!-- The fields stay where they are, only the values turn into inputs -->
    <!-- 编辑时字段位置不变，仅将内容替换为输入框 -->
    <form @submit.prevent="handleSubmit">
      <dl class="grid grid-cols-1 gap-x-10 gap-y-1 lg:grid-cols-2">
        <div v-for="{ key, label, isReadonly } in fields" :key="key" class="flex min-h-10 items-center gap-4">
          <dt class="w-24 shrink-0 text-muted-foreground">
            {{ label }}
          </dt>
          <dd class="min-w-0 flex-1 wrap-anywhere">
            <NInput v-if="isEditing && !isReadonly" v-model:value="model[key]" :placeholder="t('organization.enter', { label })" :maxlength="80" :input-props="{ 'aria-label': label }" />
            <template v-else>
              {{ profile[key] || "-" }}
            </template>
          </dd>
        </div>
      </dl>
      <div v-if="isEditing" class="mt-4 flex justify-end gap-3">
        <NButton @click="isEditing = false">
          {{ t("common.cancel") }}
        </NButton>
        <NButton type="primary" attr-type="submit" :disabled="!isComplete" :loading="isSaving">
          {{ t("common.save") }}
        </NButton>
      </div>
    </form>
  </PageSection>
</template>
