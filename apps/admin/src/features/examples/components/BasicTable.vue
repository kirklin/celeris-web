<script setup lang="ts">
import type { TestCase } from "../useTestCaseColumns";
import { tableFeatures, useTable } from "@tanstack/vue-table";
import { useTestCaseColumns } from "../useTestCaseColumns";

const { t } = useI18n();

const testCases = computed<TestCase[]>(() => ["weather", "joke", "translate", "plan", "explain", "hobby"].map((key, index) => ({
  id: index + 1,
  input: t(`examples.table.cases.${key}.input`),
  expected: t(`examples.table.cases.${key}.expected`),
  isPassed: key !== "hobby",
})));

const features = tableFeatures({});
const table = useTable({
  features,
  columns: useTestCaseColumns<typeof features>(),
  get data() {
    return testCases.value;
  },
});
</script>

<template>
  <!-- Wider by the padding of its cells, so that the texts line up with the title -->
  <!-- 向两侧加宽一个单元格内边距，使文字与标题对齐 -->
  <CATable :table="table" class="-mx-3" />
</template>
