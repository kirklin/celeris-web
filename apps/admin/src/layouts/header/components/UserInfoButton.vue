<script setup lang="ts">
import { useRoleLabel } from "~/composables";
import { useUserStore } from "~/store/modules/user";

const { t } = useI18n();
const router = useRouter();
const userStore = useUserStore();
const userInfo = computed(() => userStore.getUserInfo);
const { getRoleLabel } = useRoleLabel();
const dialog = useDialog();
const message = useMessage();
function handleLogout() {
  dialog.warning({
    title: t("layouts.logoutConfirmation.title"),
    content: t("layouts.logoutConfirmation.content"),
    positiveText: t("layouts.logoutConfirmation.positiveText"),
    negativeText: t("layouts.logoutConfirmation.negativeText"),
    onPositiveClick: async () => {
      await userStore.logout();
      message.success(t("layouts.logoutConfirmation.onPositiveClickMessage"));
    },
  });
}
</script>

<template>
  <NPopover trigger="click" placement="bottom-end" :show-arrow="false">
    <template #trigger>
      <NEl
        tag="button" type="button" :aria-label="t('layouts.userInfo.userInformation')"
        class="flex items-center rounded-full p-0.5 cursor-pointer bg-[var(--action-color)] hover:bg-[var(--hover-color)]"
      >
        <NAvatar round :size="28" :src="userInfo?.avatarUrl" />
      </NEl>
    </template>
    <div class="w-48 py-1">
      <div class="px-2 pb-2">
        <div class="font-bold truncate">
          {{ userInfo?.fullName }}
        </div>
        <div class="text-xs opacity-60">
          {{ t('layouts.userInfo.rolesList', { roles: getRoleLabel(userInfo?.roles) }) }}
        </div>
      </div>
      <NButton block quaternary size="small" class="justify-start!" @click="router.push({ name: 'Profile' })">
        {{ t('routes.profile.profile') }}
      </NButton>
      <NButton block quaternary size="small" class="justify-start!" @click="handleLogout">
        {{ t('layouts.userInfo.logoutButton') }}
      </NButton>
    </div>
  </NPopover>
</template>
