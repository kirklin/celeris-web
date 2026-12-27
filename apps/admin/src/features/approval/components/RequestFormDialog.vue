<script setup lang="ts">
import type { ApprovalField, ApprovalForm } from "@celeris/api/model";
import type { FormInst, FormRules } from "naive-ui";
import type { FieldValue } from "../formatFieldValue";
import { useApprovalStore } from "~/stores/approval";
import { useOrganizationStore } from "~/stores/organization";
import { formatFieldValue } from "../formatFieldValue";

const props = defineProps<{
  form: ApprovalForm;
}>();

const emit = defineEmits<{
  submitted: [];
}>();

const isShown = defineModel<boolean>("show", { required: true });

const { t, locale } = useI18n();
const message = useMessage();
const { submit } = useApprovalStore();
const { getMemberName } = useOrganizationStore();

const formRef = useTemplateRef<FormInst>("form");
const model = ref<Record<string, any>>({});
const isSubmitting = ref(false);

watch([isShown, () => props.form.id], () => {
  if (isShown.value) {
    model.value = Object.fromEntries(props.form.fields.map(({ key }) => [key, null]));
  }
}, { immediate: true });

const rules = computed<FormRules>(() => Object.fromEntries(props.form.fields.map(field => [field.key, {
  required: field.isRequired,
  // Numbers and dates are not texts, so the check is done here
  // 数字和日期不是文本，因此在此处统一校验
  validator: () => !field.isRequired || formatFieldValue(field.type, model.value[field.key], locale.value) !== "" || new Error(getPlaceholder(field)),
  trigger: ["blur", "change"],
}])));

function getPlaceholder({ type, label }: ApprovalField): string {
  const isChosen = type === "select" || type === "date" || type === "dateRange";
  // In the middle of an English sentence the label starts in lower case
  // 英文句子中的字段名称以小写字母开头
  return t(isChosen ? "approval.form.choose" : "approval.form.enter", { label: locale.value === "en" ? label.toLowerCase() : label });
}

async function handleSubmit() {
  try {
    await formRef.value?.validate();
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
    return;
  }
  isSubmitting.value = true;
  try {
    await submit({
      formId: props.form.id,
      items: props.form.fields
        .map(({ key, label, type }) => ({ label, value: formatFieldValue(type, model.value[key] as FieldValue, locale.value) }))
        .filter(({ value }) => value),
    });
  } catch {
    // The request has already shown the error, what was filled in stays
    // 请求已显示错误信息，保留已填写的内容
    return;
  } finally {
    isSubmitting.value = false;
  }
  message.success(t("approval.form.success"));
  isShown.value = false;
  emit("submitted");
}
</script>

<template>
  <NModal v-model:show="isShown" preset="card" :title="form.name" class="w-[min(32rem,calc(100vw-2rem))]!">
    <NForm ref="form" :model="model" :rules="rules" @submit.prevent="handleSubmit">
      <NFormItem v-for="field in form.fields" :key="field.key" :path="field.key" :label="field.label">
        <NSelect
          v-if="field.type === 'select'"
          v-model:value="model[field.key]"
          :options="field.options?.map(option => ({ value: option, label: option }))"
          :placeholder="getPlaceholder(field)"
        />
        <NDatePicker
          v-else-if="field.type === 'date' || field.type === 'dateRange'"
          v-model:value="model[field.key]"
          :type="field.type === 'date' ? 'date' : 'daterange'"
          :actions="null"
          close-on-select
          class="w-full"
        />
        <NInputNumber v-else-if="field.type === 'number' || field.type === 'money'" v-model:value="model[field.key]" :min="0" :show-button="false" :placeholder="getPlaceholder(field)" class="w-full">
          <template v-if="field.type === 'money'" #prefix>
            ¥
          </template>
        </NInputNumber>
        <NInput
          v-else
          v-model:value="model[field.key]"
          :type="field.type"
          :placeholder="getPlaceholder(field)"
          :autosize="field.type === 'textarea' ? { minRows: 3, maxRows: 6 } : undefined"
          :maxlength="field.type === 'textarea' ? 500 : 60"
        />
      </NFormItem>

      <!-- Who it goes to, before it is sent. 提交前就能看到由谁审批 -->
      <div class="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span class="mr-2 text-muted-foreground">{{ t("approval.form.approvers") }}</span>
        <template v-for="(approverId, index) in form.approverIds" :key="approverId">
          <CAIcon v-if="index" icon="icon-[ca--chevron-right]" class="text-sm! text-subtle-foreground" />
          <span class="flex items-center gap-1.5">
            <NameAvatar :name="getMemberName(approverId)" :size="20" />
            {{ getMemberName(approverId) }}
          </span>
        </template>
      </div>

      <div class="flex justify-end gap-3">
        <NButton @click="isShown = false">
          {{ t("common.cancel") }}
        </NButton>
        <NButton type="primary" attr-type="submit" :loading="isSubmitting">
          {{ t("approval.form.submit") }}
        </NButton>
      </div>
    </NForm>
  </NModal>
</template>
