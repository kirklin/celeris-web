<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <PageContainer>
    <PageSection :description="t('examples.directive.rippleHint')">
      <div class="grid gap-4 sm:grid-cols-2">
        <button v-ripple type="button" class="h-40 rounded-lg border border-border transition-colors hover:bg-sunken">
          {{ t("examples.directive.rippleOnPanel") }}
        </button>
        <button v-ripple type="button" class="h-40 rounded-lg bg-primary text-primary-foreground">
          {{ t("examples.directive.rippleOnColor") }}
        </button>
      </div>
    </PageSection>
  </PageContainer>
</template>
