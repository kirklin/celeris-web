<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import { renderIcon } from "@celeris/vue";
import { createLoginLocation } from "~/app/router/login";
import { useUserStore } from "~/stores/user";

const { t } = useI18n();
const router = useRouter();
const dialog = useDialog();
const message = useMessage();
const userStore = useUserStore();
const { getRoleLabel } = useRoleLabel();

const options = computed<DropdownOption[]>(() => [
  { key: "user", type: "render", render: renderUser },
  { key: "divider", type: "divider" },
  { key: "profile", label: t("profile.title"), icon: renderIcon("icon-[tabler--user]") },
  { key: "logout", label: t("layout.logout"), icon: renderIcon("icon-[tabler--logout]") },
]);

function renderUser() {
  const { fullName, username } = userStore.userInfo ?? {};
  return h("div", { class: "max-w-60 min-w-44 px-3.5 py-1.5" }, [
    h("div", { class: "truncate font-medium" }, fullName ?? username),
    h("div", { class: "truncate text-sm text-muted-foreground" }, getRoleLabel(userStore.roles)),
  ]);
}

function handleSelect(key: string) {
  if (key === "profile") {
    void router.push({ name: "Profile" });
  } else {
    confirmLogout();
  }
}

function confirmLogout() {
  dialog.create({
    title: t("layout.logoutConfirmation.title"),
    showIcon: false,
    content: t("layout.logoutConfirmation.content"),
    positiveText: t("layout.logout"),
    negativeText: t("common.cancel"),
    onPositiveClick: async () => {
      await userStore.logout();
      await router.push(createLoginLocation());
      message.success(t("layout.logoutConfirmation.success"));
    },
  });
}
</script>

<template>
  <NDropdown :options="options" trigger="click" placement="bottom-end" @select="handleSelect">
    <button type="button" :aria-label="t('layout.account')" class="flex shrink-0 rounded-full">
      <NAvatar round :size="28" :src="userStore.userInfo?.avatarUrl">
        <!-- Shown when there is no picture. 没有头像时显示首字母 -->
        <template v-if="!userStore.userInfo?.avatarUrl">
          {{ userStore.userInfo?.username?.[0]?.toUpperCase() }}
        </template>
      </NAvatar>
    </button>
  </NDropdown>
</template>
