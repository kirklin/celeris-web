<script setup lang="ts">
import { PageConstants } from "~/shared/constants";
import ResultHeader from "../components/ResultHeader.vue";

const { t } = useI18n();
const router = useRouter();

const items = computed(() => ["network", "tooLong"].map(reason => ({
  label: t(`examples.result.reasons.${reason}.title`),
  value: t(`examples.result.reasons.${reason}.solution`),
})));
</script>

<template>
  <PageContainer>
    <PageSection>
      <div class="flex w-full max-w-2xl flex-col gap-6">
        <ResultHeader :is-success="false" :title="t('examples.result.failTitle')" :description="t('examples.result.failHint')" />
        <InfoList :items="items" />
        <div class="flex gap-3">
          <NButton type="primary" @click="router.push(PageConstants.ROOT)">
            {{ t("common.backHome") }}
          </NButton>
          <NButton @click="router.back()">
            {{ t("common.goBack") }}
          </NButton>
        </div>
      </div>
    </PageSection>
  </PageContainer>
</template>
