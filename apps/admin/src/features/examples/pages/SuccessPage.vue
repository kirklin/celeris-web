<script setup lang="ts">
import { formatToDateTime } from "@celeris/core/utils";
import { PageConstants } from "~/shared/constants";
import ResultHeader from "../components/ResultHeader.vue";

const { t } = useI18n();
const router = useRouter();

const createdAt = formatToDateTime(new Date());
const items = computed(() => [
  { label: t("examples.result.content"), value: t("examples.result.contentValue") },
  { label: t("examples.result.creator"), value: t("examples.result.creatorValue") },
  { label: t("examples.result.createdAt"), value: createdAt },
]);
</script>

<template>
  <PageContainer>
    <PageSection>
      <div class="flex w-full max-w-2xl flex-col gap-6">
        <ResultHeader is-success :title="t('examples.result.successTitle')" :description="t('examples.result.successHint')" />
        <InfoList :items="items" />
        <div>
          <NButton type="primary" @click="router.push(PageConstants.ROOT)">
            {{ t("common.backHome") }}
          </NButton>
        </div>
      </div>
    </PageSection>
  </PageContainer>
</template>
