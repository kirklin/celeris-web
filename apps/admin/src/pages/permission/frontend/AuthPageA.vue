<script setup lang="ts">
import { RoleConstants } from "@celeris/constants";

const { t } = useI18n();
const { getRoleLabel } = useRoleLabel();
</script>

<template>
  <NCard :title="t('page.permission.roleButtonText', { role: getRoleLabel(RoleConstants.ADMIN) })" />
</template>

<style scoped>

</style>
