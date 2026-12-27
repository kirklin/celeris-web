<script setup lang="ts">
import { useUserStore } from "~/stores/user";

const { t } = useI18n();
const userStore = useUserStore();
const { getRoleLabel } = useRoleLabel();

const items = computed(() => {
  const { username, email, phone } = userStore.userInfo ?? {};
  return [
    { label: t("profile.username"), value: username },
    { label: t("profile.role"), value: getRoleLabel(userStore.roles) },
    { label: t("profile.email"), value: email },
    { label: t("profile.phone"), value: phone },
  ];
});
</script>

<template>
  <PagePanel :title="t('profile.title')">
    <div class="w-full max-w-2xl">
      <div class="mb-6 flex items-center gap-4">
        <NAvatar round :size="64" :src="userStore.userInfo?.avatarUrl" />
        <h2 class="text-xl font-medium">
          {{ userStore.userInfo?.fullName ?? userStore.userInfo?.username }}
        </h2>
      </div>
      <InfoList :items="items" />
    </div>
  </PagePanel>
</template>
