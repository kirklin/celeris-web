<script lang="ts" setup>
import { copyToClipboard } from "@celeris/utils";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";

defineOptions({
  name: "Copy",
});
const { t } = useI18n();
const message = useMessage();
const source = ref("");
function handleCopy() {
  copyToClipboard(
    source.value,
    () => message.success(t("page.copyDirective.copySuccess")),
    () => message.error(t("page.copyDirective.copyError")),
  );
}
</script>

<template>
  <PageWrapper>
    <NCard :title="t('page.copyDirective.copyDirective')">
      <NInputGroup>
        <NInput v-model:value="source" :placeholder="t('page.copyDirective.copyPlaceholder')" />
        <NButton type="primary" :disabled="!source" @click="handleCopy">
          {{ t("page.copyDirective.copy") }}
        </NButton>
      </NInputGroup>
    </NCard>
  </PageWrapper>
</template>

<style scoped></style>
