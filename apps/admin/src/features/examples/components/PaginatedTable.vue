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

const keyword = ref("");
const results = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  return testCases.value.filter(({ input, expected }) => `${input} ${expected}`.toLowerCase().includes(text));
});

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
    return results.value;
  },
});

// The page that was open may not exist any more
// 筛选后，当前页码可能已不存在
watch(keyword, () => table.setPageIndex(0));

const pagination = computed(() => table.atoms.pagination.get());
</script>

<template>
  <PageSection :title="t('examples.table.pagination')">
    <template #extra>
      <NInput v-model:value="keyword" :placeholder="t('examples.table.search')" clearable size="small" class="md:max-w-56">
        <template #prefix>
          <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
        </template>
      </NInput>
    </template>
    <CATable :table="table" class="-mx-3" />
    <NPagination
      :page="pagination.pageIndex + 1"
      :page-size="pagination.pageSize"
      :page-count="table.getPageCount()"
      :page-sizes="[10, 20, 50]"
      :page-slot="isMobile ? 5 : 9"
      :show-size-picker="!isMobile"
      class="mt-4 justify-end"
      @update:page="(page: number) => table.setPageIndex(page - 1)"
      @update:page-size="(size: number) => table.setPageSize(size)"
    >
      <template v-if="!isMobile" #prefix>
        <span class="text-muted-foreground">{{ t("common.total", { count: results.length }) }}</span>
      </template>
      <template #prev>
        <CAIcon icon="icon-[ca--chevron-left]" class="text-base!" />
      </template>
      <template #next>
        <CAIcon icon="icon-[ca--chevron-right]" class="text-base!" />
      </template>
    </NPagination>
  </PageSection>
</template>
