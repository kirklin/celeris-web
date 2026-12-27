<script lang="ts" setup>
import type { FormInst, FormItemRule, FormRules } from "naive-ui";

import type { SignUpFromType } from "~/pages/login/types";
import {

  NButton,
  NForm,
  NFormItem,
  NInput,
  useMessage,
} from "naive-ui";

import { ref } from "vue";
import { getLoginErrorMessage } from "~/pages/login/utils";
import { useUserStore } from "~/store/modules/user";

const { t } = useI18n();

const formRef = ref<FormInst | null>(null);

const model = ref<SignUpFromType>({
  username: "kirklin",
  password: "123456",
  confirmPassword: "123456",
});
const message = useMessage();
const loading = ref<boolean>(false);
const notification = useNotification();
const rules: FormRules = {
  username: [
    {
      required: true,
      trigger: ["blur"],
      message: t("page.login.form.username.error"),
    },
  ],
  password: [
    {
      required: true,
      trigger: ["blur"],
      message: t("page.login.form.password.error"),
    },
  ],
  confirmPassword: [
    {
      required: true,
      trigger: ["blur"],
      message: t("page.login.form.confirmPassword.error"),
    },
    {
      validator: (rule: FormItemRule, value: string): boolean => {
        return value === model.value.password;
      },
      message: t("page.login.form.confirmPassword.validator"),
      trigger: ["blur", "password-input"],
    },
  ],
};

async function signUp(e: Event) {
  e.preventDefault();
  try {
    await formRef.value?.validate();
  } catch {
    return;
  }

  loading.value = true;
  try {
    // There is no sign-up API in this template, so it logs in with the demo account
    // 模板没有注册接口，这里使用演示账号登录
    const userInfo = await useUserStore().login({
      username: "kirklin",
      password: "123456",
      remember: true,
      errorMessageMode: "none",
    });
    if (userInfo) {
      notification.success({
        title: t("page.login.notification.loginSuccessMessage"),
        content: t("page.login.notification.welcomeBackMessage", { username: userInfo.fullName }),
        duration: 3000,
      });
    }
  } catch (error) {
    message.error(getLoginErrorMessage(error, t("page.login.form.incorrectAccountOrPassword")));
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <NForm ref="formRef" :model="model" :rules="rules">
    <NFormItem path="username" :label="t('page.login.form.username.label')">
      <NInput v-model:value="model.username" size="large" :placeholder="t('page.login.form.username.placeholder')" @keydown.enter="signUp" />
    </NFormItem>
    <NFormItem path="password" :label="t('page.login.form.password.label')">
      <NInput
        v-model:value="model.password"
        type="password"
        size="large"
        show-password-on="click"
        :placeholder="t('page.login.form.password.placeholder')"
        @keydown.enter="signUp"
      />
    </NFormItem>
    <NFormItem path="confirmPassword" :label="t('page.login.form.confirmPassword.label')" first>
      <NInput
        v-model:value="model.confirmPassword"
        type="password"
        :disabled="!model.password"
        size="large"
        show-password-on="click"
        :placeholder="t('page.login.form.confirmPassword.placeholder')"
        @keydown.enter="signUp"
      />
    </NFormItem>
    <div class="flex flex-col items-end">
      <div class="w-full">
        <NButton type="primary" :loading="loading" class="!w-full" size="large" @click="signUp">
          {{ t('page.login.form.registerButton') }}
        </NButton>
      </div>
    </div>
  </NForm>
</template>
