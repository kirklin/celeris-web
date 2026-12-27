<script setup lang="ts">
import type { TestCase } from "../useTestCaseColumns";
import { tableFeatures, useTable } from "@tanstack/vue-table";
import { useTestCaseColumns } from "../useTestCaseColumns";

const { t } = useI18n();

const testCases = computed<TestCase[]>(() => ["weather", "joke", "translate", "plan", "explain", "book", "sky", "backup", "cook", "hobby"].map((key, index) => ({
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
  <PageContainer>
    <PageSection>
      <CATable :table="table" />
    </PageSection>
  </PageContainer>
</template>
