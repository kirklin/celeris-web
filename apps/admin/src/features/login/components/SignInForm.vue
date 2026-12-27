<script setup lang="ts">
import type { FormInst, FormRules } from "naive-ui";
import { useLogin } from "../useLogin";

const emit = defineEmits<{
  forgotPassword: [];
}>();

const { t } = useI18n();
const { isLoading, login } = useLogin();

// The demo account is filled in, so that everyone can have a look around
// 预先填写演示账号，方便直接体验
const account = reactive({ username: "kirklin", password: "123456" });
const shouldRemember = ref(true);
const formRef = useTemplateRef<FormInst>("form");

const rules = computed<FormRules>(() => ({
  username: { required: true, message: t("login.usernamePlaceholder"), trigger: "blur" },
  password: { required: true, message: t("login.passwordPlaceholder"), trigger: "blur" },
}));

async function handleSubmit() {
  try {
    await formRef.value?.validate();
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
    return;
  }
  await login({ ...account }, shouldRemember.value);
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
        :input-props="{ autocomplete: 'current-password' }"
      />
    </NFormItem>
    <div class="mb-6 flex items-center justify-between">
      <NCheckbox v-model:checked="shouldRemember">
        {{ t("login.remember") }}
      </NCheckbox>
      <NButton text type="primary" @click="emit('forgotPassword')">
        {{ t("login.forgotPasswordLink") }}
      </NButton>
    </div>
    <NButton type="primary" attr-type="submit" size="large" block :loading="isLoading">
      {{ t("login.signIn.submit") }}
    </NButton>
  </NForm>
</template>
