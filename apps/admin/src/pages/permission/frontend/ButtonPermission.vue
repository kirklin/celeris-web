<script setup lang="ts">
import { RoleConstants } from "@celeris/constants";

import Authority from "~/component/Authority/src/Authority.vue";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";
import { useUserStore } from "~/store/modules/user";
import CurrentPermissionMode from "../CurrentPermissionMode.vue";

const { changeRole, hasPermission } = useAppPermission();
const { t } = useI18n();
const { getRoleLabel } = useRoleLabel();
const userStore = useUserStore();
const isAdmin = computed(() => userStore.getRoleList.includes(RoleConstants.ADMIN));
const isUser = computed(() => userStore.getRoleList.includes(RoleConstants.USER));
</script>

<template>
  <PageWrapper>
    <NCard :title="t('page.permission.pageTitles.button')">
      <CurrentPermissionMode />

      <NCard class="my-4" :title="t('page.permission.currentRole')" embedded :bordered="false">
        {{ getRoleLabel(userStore.getRoleList) }}
      </NCard>

      <NAlert class="my-4" type="info" :title="t('page.permission.clickToSeeButtonChange')" show-icon />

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
      <NDivider>{{ t('page.permission.componentWayTitle') }}</NDivider>
      <Authority :value="RoleConstants.ADMIN">
        <NButton type="primary" class="m-2">
          {{ t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.ADMIN) }) }}
        </NButton>
      </Authority>

      <Authority :value="RoleConstants.USER">
        <NButton strong secondary type="info" class="m-2">
          {{ t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.USER) }) }}
        </NButton>
      </Authority>

      <Authority :value="[RoleConstants.USER, RoleConstants.ADMIN]">
        <NButton strong secondary type="success" class="m-2">
          {{ t('page.permission.roleButtonText', { role: getRoleLabel([RoleConstants.USER, RoleConstants.ADMIN]) }) }}
        </NButton>
      </Authority>

      <NDivider>{{ t('page.permission.functionWayTitle') }}</NDivider>
      <NButton v-if="hasPermission(RoleConstants.ADMIN)" type="primary" class="m-2">
        {{ t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.ADMIN) }) }}
      </NButton>

      <NButton v-if="hasPermission(RoleConstants.USER)" strong secondary type="info" class="m-2">
        {{ t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.USER) }) }}
      </NButton>

      <NButton v-if="hasPermission([RoleConstants.USER, RoleConstants.ADMIN])" strong secondary type="success" class="m-2">
        {{ t('page.permission.roleButtonText', { role: getRoleLabel([RoleConstants.USER, RoleConstants.ADMIN]) }) }}
      </NButton>

      <NDivider>{{ t('page.permission.directiveWayTitle') }}</NDivider>
      <NButton v-auth="RoleConstants.ADMIN" type="primary" class="m-2">
        {{ t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.ADMIN) }) }}
      </NButton>

      <NButton v-auth="RoleConstants.USER" strong secondary type="info" class="m-2">
        {{ t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.USER) }) }}
      </NButton>

      <NButton v-auth="[RoleConstants.USER, RoleConstants.ADMIN]" strong secondary type="success" class="m-2">
        {{ t('page.permission.roleButtonText', { role: getRoleLabel([RoleConstants.USER, RoleConstants.ADMIN]) }) }}
      </NButton>
    </NCard>
  </PageWrapper>
</template>

<style scoped>

</style>
