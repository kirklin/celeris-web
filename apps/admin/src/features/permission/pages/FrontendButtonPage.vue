<script setup lang="ts">
import { RoleConstants } from "@celeris/api/model";
import ButtonExamples from "../components/ButtonExamples.vue";
import PermissionSwitcher from "../components/PermissionSwitcher.vue";
import { useDemoAccount } from "../useDemoAccount";

const { t } = useI18n();
const { getRoleLabel } = useRoleLabel();
const { isBackendMode } = useDemoAccount();

const { ADMIN, USER } = RoleConstants;
const examples = computed(() => [[ADMIN], [USER], [ADMIN, USER]].map(roles => ({
  label: t("permission.visibleTo", { role: getRoleLabel(roles) }),
  required: roles,
})));
</script>

<template>
  <PageContainer>
    <PermissionSwitcher mode="frontend" />
    <ButtonExamples v-if="!isBackendMode" :examples="examples" />
  </PageContainer>
</template>
