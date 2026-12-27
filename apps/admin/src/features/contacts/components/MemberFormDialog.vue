<script setup lang="ts">
import type { EmploymentType, Member, MemberInput } from "@celeris/api/model";
import type { FormInst, FormRules } from "naive-ui";
import { formatToDate, getErrorMessage } from "@celeris/core/utils";
import { useOrganizationStore } from "~/stores/organization";
import DepartmentTree from "./DepartmentTree.vue";

const props = defineProps<{
  // The member to edit. A new one is added without it
  // 要编辑的成员，不传时添加新成员
  member?: Member;
  defaultDepartmentId?: string;
}>();

const isShown = defineModel<boolean>("show", { required: true });

const { t } = useI18n();
const message = useMessage();
const organizationStore = useOrganizationStore();

const formRef = useTemplateRef<FormInst>("form");
const model = ref<MemberInput>(createModel());
const isSaving = ref(false);
// What the server says about it, such as an email that is taken
// 服务器返回的错误，例如邮箱已被使用
const serverError = ref("");

watch(isShown, () => {
  model.value = createModel();
  serverError.value = "";
});

function createModel(): MemberInput {
  return props.member
    ? { ...props.member }
    : { name: "", title: "", departmentId: props.defaultDepartmentId ?? "", email: "", phone: "", city: "", status: "invited", employmentType: "fullTime", joinedAt: formatToDate() };
}

const typeOptions = computed(() => (["fullTime", "partTime", "intern", "contractor"] satisfies EmploymentType[]).map(value => ({
  value,
  label: t(`contacts.members.employmentTypes.${value}`),
})));
const managers = computed(() => organizationStore.members.filter(({ id, status }) => id !== props.member?.id && status === "active"));

const rules = computed<FormRules>(() => ({
  name: { required: true, whitespace: true, message: t("contacts.members.form.name"), trigger: "blur" },
  email: [
    { required: true, message: t("contacts.members.form.email"), trigger: "blur" },
    { type: "email", message: t("contacts.members.form.emailInvalid"), trigger: "blur" },
  ],
  phone: [
    { required: true, message: t("contacts.members.form.phone"), trigger: "blur" },
    { pattern: /^[\d\s+-]{6,20}$/, message: t("contacts.members.form.phoneInvalid"), trigger: "blur" },
  ],
  title: { required: true, whitespace: true, message: t("contacts.members.form.jobTitle"), trigger: "blur" },
  departmentId: { required: true, message: t("contacts.members.form.department"), trigger: "change" },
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
  serverError.value = "";
  try {
    await organizationStore.saveMember(model.value);
    message.success(t(props.member ? "common.saveSuccess" : "contacts.members.added"));
    isShown.value = false;
  } catch (error) {
    serverError.value = getErrorMessage(error);
  } finally {
    isSaving.value = false;
  }
}
</script>

<template>
  <NModal v-model:show="isShown" preset="card" :title="t(member ? 'contacts.members.edit' : 'contacts.members.add')" class="w-[min(42rem,calc(100vw-2rem))]!">
    <NForm ref="form" :model="model" :rules="rules" @submit.prevent="handleSubmit">
      <h3 class="mb-3 font-medium">
        {{ t("contacts.members.form.basic") }}
      </h3>
      <div class="grid grid-cols-1 gap-x-5 md:grid-cols-2">
        <NFormItem path="name" :label="t('contacts.members.name')">
          <NInput v-model:value="model.name" :placeholder="t('contacts.members.form.name')" :maxlength="40" />
        </NFormItem>
        <NFormItem path="phone" :label="t('contacts.members.phone')">
          <NInput v-model:value="model.phone" :placeholder="t('contacts.members.form.phone')" :maxlength="20" />
        </NFormItem>
        <NFormItem path="email" :label="t('contacts.members.email')" class="md:col-span-2">
          <NInput v-model:value="model.email" :placeholder="t('contacts.members.form.email')" :maxlength="80" />
        </NFormItem>
      </div>

      <h3 class="mt-1 mb-3 font-medium">
        {{ t("contacts.members.form.work") }}
      </h3>
      <div class="grid grid-cols-1 gap-x-5 md:grid-cols-2">
        <NFormItem path="departmentId" :label="t('contacts.members.department')">
          <DepartmentTree :model-value="model.departmentId || undefined" is-select :placeholder="t('contacts.members.form.department')" @update:model-value="(id?: string) => model.departmentId = id ?? ''" />
        </NFormItem>
        <NFormItem path="title" :label="t('contacts.members.jobTitle')">
          <NInput v-model:value="model.title" :placeholder="t('contacts.members.form.jobTitle')" :maxlength="40" />
        </NFormItem>
        <NFormItem path="managerId" :label="t('contacts.members.manager')">
          <MemberSelect :value="model.managerId ?? null" :members="managers" @update:value="(id) => model.managerId = (id as string | null) ?? undefined" />
        </NFormItem>
        <NFormItem path="employmentType" :label="t('contacts.members.employmentType')">
          <NSelect v-model:value="model.employmentType" :options="typeOptions" />
        </NFormItem>
        <NFormItem path="joinedAt" :label="t('contacts.members.joinedAt')">
          <NDatePicker v-model:formatted-value="model.joinedAt" value-format="yyyy-MM-dd" type="date" class="w-full" />
        </NFormItem>
        <NFormItem path="city" :label="t('contacts.members.city')">
          <NInput v-model:value="model.city" :placeholder="t('contacts.members.form.city')" :maxlength="40" />
        </NFormItem>
      </div>

      <div class="flex items-center justify-end gap-3">
        <p v-if="serverError" class="mr-auto text-error" role="alert">
          {{ serverError }}
        </p>
        <NButton @click="isShown = false">
          {{ t("common.cancel") }}
        </NButton>
        <NButton type="primary" attr-type="submit" :loading="isSaving">
          {{ t("common.save") }}
        </NButton>
      </div>
    </NForm>
  </NModal>
</template>
