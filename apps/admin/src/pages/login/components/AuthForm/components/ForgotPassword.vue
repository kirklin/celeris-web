<script lang="ts" setup>
import type { FormInst, FormRules } from "naive-ui";

import type { ForgotPasswordFromType } from "~/pages/login/types";
import {

  NButton,
  NForm,
  NFormItem,
  NInput,
  useMessage,
} from "naive-ui";
import { ref } from "vue";

const { t } = useI18n();
const formRef = ref<FormInst | null>(null);
const message = useMessage();
const loading = ref<boolean>(false);
const model = ref<ForgotPasswordFromType>({
  phoneNumber: "",
});

const rules: FormRules = {
  phoneNumber: [
    {
      required: true,
      trigger: ["blur"],
      message: t("page.login.form.forgotPassword.requiredError"),
    },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: t("page.login.form.forgotPassword.invalidFormatError"),
    },
  ],
};

async function forgotPassword(e: Event) {
  e.preventDefault();
  loading.value = true;
  try {
    await formRef.value?.validate();
    message.success(t("page.login.form.resetLinkSentMessage"));
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <NForm ref="formRef" :model="model" :rules="rules">
    <NFormItem path="phoneNumber" :label="t('page.login.form.forgotPassword.label')">
      <NInput
        v-model:value="model.phoneNumber"
        :placeholder="t('page.login.form.forgotPassword.placeholder')"
        size="large"
        @keydown.enter="forgotPassword"
      />
    </NFormItem>
    <div class="flex flex-col items-end gap-6">
      <div class="w-full">
        <NButton type="primary" :loading="loading" class="!w-full" size="large" @click="forgotPassword">
          {{ t('page.login.form.sendResetLinkButton') }}
        </NButton>
      </div>
    </div>
  </NForm>
</template>
