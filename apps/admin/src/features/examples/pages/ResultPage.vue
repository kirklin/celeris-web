<script setup lang="ts">
import ExamplePage from "../components/ExamplePage.vue";
import FailResult from "../components/FailResult.vue";
import SuccessResult from "../components/SuccessResult.vue";

const { t } = useI18n();

const isSuccess = ref(true);
const options = computed(() => [
  { value: true, label: t("examples.result.success") },
  { value: false, label: t("examples.result.fail") },
]);
</script>

<template>
  <ExamplePage>
    <CASegmented v-model="isSuccess" :options="options" :label="t('examples.result.state')" class="self-start" />
    <PageSection>
      <SuccessResult v-if="isSuccess" />
      <FailResult v-else />
    </PageSection>
  </ExamplePage>
</template>
