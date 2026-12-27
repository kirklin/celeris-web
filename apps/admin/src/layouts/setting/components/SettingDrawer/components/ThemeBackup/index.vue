<script setup lang="ts">
import { copyToClipboard } from "@celeris/utils";
import { useDesignStore } from "~/store/modules/design";

defineOptions({
  name: "ThemeBackup",
});
const { t } = useI18n();
const message = useMessage();
const designStore = useDesignStore();

function handleResetSetting() {
  designStore.resetDesignState();
  message.success(t("layouts.header.themeConfig.message.resetConfigSuccess"));
}
function handleCopySetting() {
  copyToClipboard(
    JSON.stringify(designStore.$state),
    () => message.success(t("layouts.header.themeConfig.message.copyConfigSuccess")),
    () => message.error(t("layouts.header.themeConfig.message.copyConfigError")),
  );
}
</script>

<template>
  <NDivider title-placement="center">
    {{ t('layouts.header.themeConfig.title') }}
  </NDivider>
  <NSpace vertical>
    <NButton type="primary" :block="true" @click="handleCopySetting">
      {{ t('layouts.header.themeConfig.copyConfigButton') }}
    </NButton>
    <NButton type="warning" :block="true" @click="handleResetSetting">
      {{ t('layouts.header.themeConfig.resetConfigButton') }}
    </NButton>
  </NSpace>
</template>

<style scoped></style>
