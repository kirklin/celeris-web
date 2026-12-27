<script setup lang="ts">
import { RoleConstants } from "@celeris/api/model";

const { t } = useI18n();
const { getRoleLabel } = useRoleLabel();
</script>

<template>
  <PageContainer>
    <PageSection :title="t('permission.visibleTo', { role: getRoleLabel(RoleConstants.ADMIN) })" :description="t('permission.rolePageHint')" />
  </PageContainer>
</template>
