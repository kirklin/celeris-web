<script setup lang="ts">
import ExamplePage from "../components/ExamplePage.vue";

const { t } = useI18n();
const { handleSuccess, handleError } = useCopy();
const text = ref("");
</script>

<template>
  <ExamplePage>
    <PageSection :title="t('examples.directive.copy')" :description="t('examples.directive.copyHint')">
      <div class="flex max-w-xl gap-3">
        <NInput v-model:value="text" :placeholder="t('examples.directive.copyPlaceholder')" />
        <NButton v-copy="{ text, onSuccess: handleSuccess, onError: handleError }" type="primary" :disabled="!text">
          {{ t("common.copy") }}
        </NButton>
      </div>
    </PageSection>
    <PageSection :title="t('examples.directive.ripple')" :description="t('examples.directive.rippleHint')">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button v-ripple type="button" class="h-40 rounded-lg border border-border transition-colors hover:bg-sunken">
          {{ t("examples.directive.rippleOnPanel") }}
        </button>
        <button v-ripple type="button" class="h-40 rounded-lg bg-primary text-primary-foreground">
          {{ t("examples.directive.rippleOnColor") }}
        </button>
      </div>
    </PageSection>
  </ExamplePage>
</template>
