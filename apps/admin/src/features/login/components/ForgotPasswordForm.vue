<script setup lang="ts">
import type { FormInst, FormRules } from "naive-ui";

const { t } = useI18n();
const message = useMessage();

const model = reactive({ phone: "" });
const formRef = useTemplateRef<FormInst>("form");

const rules = computed<FormRules>(() => ({
  phone: [
    { required: true, message: t("login.phoneRequired"), trigger: "blur" },
    { pattern: /^1[3-9]\d{9}$/, message: t("login.phoneInvalid"), trigger: "blur" },
  ],
}));

async function handleSubmit() {
  try {
    await formRef.value?.validate();
    // There is no API for this in the template
    // 模板没有对应的接口
    message.success(t("login.resetLinkSent"));
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
  }
}
</script>

<template>
  <NForm ref="form" :model="model" :rules="rules" :show-require-mark="false" @submit.prevent="handleSubmit">
    <NFormItem path="phone" :label="t('login.phone')">
      <NInput v-model:value="model.phone" :placeholder="t('login.phonePlaceholder')" size="large" :input-props="{ autocomplete: 'tel', inputmode: 'tel' }" />
    </NFormItem>
    <NButton type="primary" attr-type="submit" size="large" block>
      {{ t("login.forgotPassword.submit") }}
    </NButton>
  </NForm>
</template>
