<script setup lang="ts">
import type { Group } from "@celeris/api/model";
import type { FormInst, FormRules } from "naive-ui";
import { useOrganizationStore } from "~/stores/organization";

const props = defineProps<{
  // The group to edit. A new one is created without it
  // 要编辑的群组，不传时创建新群组
  group?: Group;
}>();

const isShown = defineModel<boolean>("show", { required: true });

const { t } = useI18n();
const message = useMessage();
const organizationStore = useOrganizationStore();

const formRef = useTemplateRef<FormInst>("form");
const model = ref(createModel());
const isSaving = ref(false);

watch(isShown, () => {
  model.value = createModel();
});

// The owner is always in the group, so only the others are chosen
// 群主始终在群组中，因此只选择其他成员
function createModel() {
  const { name = "", description = "", isPublic = true, memberIds = [], ownerId } = props.group ?? {};
  return { name, description, isPublic, memberIds: memberIds.filter(id => id !== ownerId) };
}

const ownerId = computed(() => props.group?.ownerId ?? organizationStore.currentMember?.id ?? "");
const candidates = computed(() => organizationStore.members.filter(({ id, status }) => id !== ownerId.value && status !== "suspended"));

const rules = computed<FormRules>(() => ({
  name: { required: true, whitespace: true, message: t("contacts.groups.form.name"), trigger: "blur" },
  memberIds: { type: "array", required: true, min: 1, message: t("common.selectMember"), trigger: "change" },
}));

async function handleSubmit() {
  try {
    await formRef.value?.validate();
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
    return;
  }
  isSaving.value = true;
  try {
    await organizationStore.saveGroup({ ...props.group, ...model.value, ownerId: ownerId.value, memberIds: [ownerId.value, ...model.value.memberIds] });
    message.success(t(props.group ? "common.saveSuccess" : "contacts.groups.created"));
    isShown.value = false;
  } finally {
    isSaving.value = false;
  }
}
</script>

<template>
  <NModal v-model:show="isShown" preset="card" :title="t(group ? 'contacts.groups.edit' : 'contacts.groups.create')" class="w-[min(30rem,calc(100vw-2rem))]!">
    <NForm ref="form" :model="model" :rules="rules" @submit.prevent="handleSubmit">
      <NFormItem path="name" :label="t('contacts.groups.name')">
        <NInput v-model:value="model.name" :placeholder="t('contacts.groups.form.name')" :maxlength="30" />
      </NFormItem>
      <NFormItem path="description" :label="t('contacts.groups.description')">
        <NInput v-model:value="model.description" type="textarea" :placeholder="t('contacts.groups.form.description')" :autosize="{ minRows: 2, maxRows: 5 }" :maxlength="120" />
      </NFormItem>
      <NFormItem path="memberIds" :label="t('contacts.members.title')">
        <MemberSelect v-model:value="model.memberIds" :members="candidates" is-multiple />
      </NFormItem>
      <label class="mb-6 flex items-center justify-between gap-4">
        <span>
          <span class="block">{{ t("contacts.groups.isPublic") }}</span>
          <span class="block text-sm text-muted-foreground">{{ t("contacts.groups.isPublicHint") }}</span>
        </span>
        <NSwitch v-model:value="model.isPublic" />
      </label>
      <div class="flex justify-end gap-3">
        <NButton @click="isShown = false">
          {{ t("common.cancel") }}
        </NButton>
        <NButton type="primary" attr-type="submit" :loading="isSaving">
          {{ t(group ? "common.save" : "contacts.groups.submit") }}
        </NButton>
      </div>
    </NForm>
  </NModal>
</template>
