<script setup lang="ts">
const { t } = useI18n();
const { handleSuccess, handleError } = useCopy();
const text = ref("");
</script>

<template>
  <PageContainer>
    <PageSection :description="t('examples.directive.copyHint')">
      <div class="flex max-w-xl gap-3">
        <NInput v-model:value="text" :placeholder="t('examples.directive.copyPlaceholder')" />
        <NButton v-copy="{ text, onSuccess: handleSuccess, onError: handleError }" type="primary" :disabled="!text">
          {{ t("common.copy") }}
        </NButton>
      </div>
    </PageSection>
  </PageContainer>
</template>
