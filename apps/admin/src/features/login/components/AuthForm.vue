<script setup lang="ts">
import type { AuthFormType } from "../types";
import ForgotPasswordForm from "./ForgotPasswordForm.vue";
import SignInForm from "./SignInForm.vue";
import SignUpForm from "./SignUpForm.vue";

const type = defineModel<AuthFormType>("type", { required: true });

const { t } = useI18n();
const message = useMessage();

const forms = { signIn: SignInForm, signUp: SignUpForm, forgotPassword: ForgotPasswordForm };

const socialLogins = [
  { key: "signInWithQQ", icon: "icon-[tabler--brand-qq]" },
  { key: "signInWithWeChat", icon: "icon-[tabler--brand-wechat]" },
];
</script>

<template>
  <Transition name="fade" mode="out-in">
    <div :key="type">
      <h1 class="mb-8 text-2xl font-medium">
        {{ t(`login.${type}.title`) }}
      </h1>

      <component :is="forms[type]" @forgot-password="type = 'forgotPassword'" />

      <template v-if="type !== 'forgotPassword'">
        <NDivider class="my-6! text-sm! text-muted-foreground!">
          {{ t("login.or") }}
        </NDivider>
        <div class="flex gap-3">
          <NButton v-for="{ key, icon } in socialLogins" :key="key" size="large" class="flex-1" @click="message.info(t('login.unsupported'))">
            <template #icon>
              <CAIcon :icon="icon" />
            </template>
            {{ t(`login.${key}`) }}
          </NButton>
        </div>
      </template>

      <p class="mt-8 text-center text-muted-foreground">
        {{ t(`login.${type}.switchHint`) }}
        <NButton text type="primary" @click="type = type === 'signIn' ? 'signUp' : 'signIn'">
          {{ t(`login.${type}.switch`) }}
        </NButton>
      </p>
    </div>
  </Transition>
</template>
