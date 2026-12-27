<script setup lang="ts">
import type { FormInst, FormRules } from "naive-ui";
import { useLogin } from "../useLogin";

const { t } = useI18n();
const { isLoading, login } = useLogin();

const account = reactive({ username: "", password: "", confirmPassword: "" });
const formRef = useTemplateRef<FormInst>("form");

const rules = computed<FormRules>(() => ({
  username: { required: true, message: t("login.usernamePlaceholder"), trigger: "blur" },
  password: { required: true, message: t("login.passwordPlaceholder"), trigger: "blur" },
  confirmPassword: [
    { required: true, message: t("login.confirmPasswordPlaceholder"), trigger: "blur" },
    { validator: (_rule, value: string) => value === account.password, message: t("login.passwordMismatch"), trigger: "blur" },
  ],
}));

async function handleSubmit() {
  try {
    await formRef.value?.validate();
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
    return;
  }
  // There is no sign-up API in this template, so it logs in with the demo account
  // 模板没有注册接口，这里使用演示账号登录
  await login({ username: "kirklin", password: "123456" }, true);
}
</script>

<template>
  <NForm ref="form" :model="account" :rules="rules" :show-require-mark="false" @submit.prevent="handleSubmit">
    <NFormItem path="username" :label="t('login.username')">
      <NInput v-model:value="account.username" :placeholder="t('login.usernamePlaceholder')" size="large" :input-props="{ autocomplete: 'username' }" />
    </NFormItem>
    <NFormItem path="password" :label="t('login.password')">
      <NInput
        v-model:value="account.password"
        type="password"
        show-password-on="click"
        :placeholder="t('login.passwordPlaceholder')"
        size="large"
        :input-props="{ autocomplete: 'new-password' }"
      />
    </NFormItem>
    <NFormItem path="confirmPassword" :label="t('login.confirmPassword')" first>
      <NInput
        v-model:value="account.confirmPassword"
        type="password"
        show-password-on="click"
        :placeholder="t('login.confirmPasswordPlaceholder')"
        size="large"
        :input-props="{ autocomplete: 'new-password' }"
      />
    </NFormItem>
    <NButton type="primary" attr-type="submit" size="large" block :loading="isLoading">
      {{ t("login.signUp.submit") }}
    </NButton>
  </NForm>
</template>
