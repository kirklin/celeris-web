<script setup lang="ts">
import ButtonExamples from "../components/ButtonExamples.vue";
import PermissionSwitcher from "../components/PermissionSwitcher.vue";
import { useDemoAccount } from "../useDemoAccount";

const { t } = useI18n();
const { isBackendMode } = useDemoAccount();

const examples = computed(() => [["1000"], ["2000"], ["1000", "2000"]].map(codes => ({
  label: t("permission.visibleWith", { code: codes.join(" / ") }),
  required: codes,
})));
</script>

<template>
  <PageContainer>
    <PermissionSwitcher mode="backend" />
    <ButtonExamples v-if="isBackendMode" :examples="examples" />
  </PageContainer>
</template>
