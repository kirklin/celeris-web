<script setup lang="ts">
import type { ChatGPTDemoTableRow } from "~/pages/components/headless-table/basic/data";

import { createColumnHelper, createPaginatedRowModel, rowPaginationFeature, tableFeatures, useTable } from "@tanstack/vue-table";
import { AppTable } from "~/component/AppTable";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";

defineOptions({
  name: "HeadlessTablePagination",
});

const { t } = useI18n();
// Only the registered features end up in the bundle
// 只有注册过的功能才会打包
const features = tableFeatures({
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});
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
const chatGPTDemoTestData: ChatGPTDemoTableRow[] = [];
onBeforeMount(() => {
  for (let i = 0; i < 100; i++) {
    chatGPTDemoTestData.push({
      id: i,
      userInput: `用户输入 ${i + 1}`,
      expectedReply: `预期回复 ${i + 1}`,
      isTestPassed: i % 2 === 0,
    });
  }
});
const table = useTable({
  features,
  get data() {
    return chatGPTDemoTestData;
  },
  columns,
});
function handlePageChange(page: number) {
  table.setPageIndex(page - 1);
}
function handlePageSizeChange(pageSize: number) {
  table.setPageSize(pageSize);
}
</script>

<template>
  <PageWrapper>
    <NCard :title="t('page.headlessTable.pageTitles.pagination')">
      <AppTable :table="table" />
      <template #action>
        <NPagination
          :page="table.atoms.pagination.get().pageIndex + 1"
          :page-size="table.atoms.pagination.get().pageSize"
          :page-count="table.getPageCount()"
          show-size-picker
          :page-sizes="[10, 20, 30, 40, 50]"
          @update:page="handlePageChange"
          @update:page-size="handlePageSizeChange"
        />
      </template>
    </NCard>
  </PageWrapper>
</template>

<style scoped>

</style>
