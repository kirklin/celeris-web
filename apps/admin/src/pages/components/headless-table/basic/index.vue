<script setup lang="ts">
import type { ChatGPTDemoTableRow } from "~/pages/components/headless-table/basic/data";

import { createColumnHelper, tableFeatures, useTable } from "@tanstack/vue-table";
import { AppTable } from "~/component/AppTable";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";
import { chatGPTDemoTestData } from "~/pages/components/headless-table/basic/data";

defineOptions({
  name: "HeadlessTableBasic",
});
const { t } = useI18n();
const features = tableFeatures({});
const columnHelper = createColumnHelper<typeof features, ChatGPTDemoTableRow>();
const columns = columnHelper.columns([
  columnHelper.accessor(row => row.userInput, {
    id: "userInput",
    cell: info => info.getValue(),
    header: () => t("page.headlessTable.columns.userInput"),
    footer: props => props.column.id,
  }),
  columnHelper.accessor(row => row.expectedReply, {
    id: "expectedReply",
    cell: info => info.getValue(),
    header: () => t("page.headlessTable.columns.expectedReply"),
    footer: props => props.column.id,
  }),
  columnHelper.accessor(row => row.isTestPassed, {
    id: "isTestPassed",
    cell: info => info.getValue() === true ? "✅" : "❌",
    header: () => t("page.headlessTable.columns.passed"),
    footer: props => props.column.id,
  }),
]);
const table = useTable({
  features,
  get data() {
    return chatGPTDemoTestData;
  },
  columns,
});
</script>

<template>
  <PageWrapper>
    <NCard :title="t('page.headlessTable.pageTitles.basic')">
      <AppTable :table="table" />
    </NCard>
  </PageWrapper>
</template>

<style scoped>

</style>
