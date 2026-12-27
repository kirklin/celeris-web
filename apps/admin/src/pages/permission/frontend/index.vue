<script setup lang="ts">
import { RoleConstants } from "@celeris/constants";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";
import { useUserStore } from "~/store/modules/user";
import CurrentPermissionMode from "../CurrentPermissionMode.vue";

const { changeRole } = useAppPermission();
const { t } = useI18n();
const { getRoleLabel } = useRoleLabel();
const userStore = useUserStore();
const isAdmin = computed(() => userStore.getRoleList.includes(RoleConstants.ADMIN));
const isUser = computed(() => userStore.getRoleList.includes(RoleConstants.USER));
</script>

<template>
  <PageWrapper>
    <NCard :title="t('page.permission.pageTitles.frontend')">
      <CurrentPermissionMode />

      <NCard class="my-4" :title="t('page.permission.currentRole')" embedded :bordered="false">
        {{ getRoleLabel(userStore.getRoleList) }}
      </NCard>

      <NAlert class="my-4" type="info" :title="t('page.permission.clickToSeeLeftMenuChange')" show-icon />

      <NCard class="mt-4" :title="t('page.permission.frontendPermissionSwitchTitle')" embedded :bordered="false">
        <NSpace>
          <NButton :type="isAdmin ? 'primary' : 'default'" @click="changeRole(RoleConstants.ADMIN)">
            {{ getRoleLabel(RoleConstants.ADMIN) }}
          </NButton>
          <NButton :type="isUser ? 'primary' : 'default'" @click="changeRole(RoleConstants.USER)">
            {{ getRoleLabel(RoleConstants.USER) }}
          </NButton>
        </NSpace>
      </NCard>
    </NCard>
  </PageWrapper>
</template>

<style scoped>
</style>
