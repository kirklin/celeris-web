<script setup lang="ts">
import type { TestCase } from "../useTestCaseColumns";
import { createPaginatedRowModel, rowPaginationFeature, tableFeatures, useTable } from "@tanstack/vue-table";
import { useTestCaseColumns } from "../useTestCaseColumns";

const { t } = useI18n();
const { isMobile } = useScreen();

const testCases = computed<TestCase[]>(() => Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  input: t("examples.table.inputNumber", { number: index + 1 }),
  expected: t("examples.table.expectedNumber", { number: index + 1 }),
  isPassed: index % 7 !== 3,
})));

// Only the registered features end up in the bundle
// 只有注册过的功能才会打包
const features = tableFeatures({
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});
const table = useTable({
  features,
  columns: useTestCaseColumns<typeof features>(),
  get data() {
    return testCases.value;
  },
});

const pagination = computed(() => table.atoms.pagination.get());
</script>

<template>
  <PageContainer>
    <CATable :table="table" />
    <NPagination
      :page="pagination.pageIndex + 1"
      :page-size="pagination.pageSize"
      :page-count="table.getPageCount()"
      :page-sizes="[10, 20, 50]"
      :page-slot="isMobile ? 5 : 9"
      :show-size-picker="!isMobile"
      class="justify-end"
      @update:page="(page: number) => table.setPageIndex(page - 1)"
      @update:page-size="(size: number) => table.setPageSize(size)"
    >
      <template #prev>
        <CAIcon icon="icon-[ca--chevron-left]" class="text-base!" />
      </template>
      <template #next>
        <CAIcon icon="icon-[ca--chevron-right]" class="text-base!" />
      </template>
    </NPagination>
  </PageContainer>
</template>
