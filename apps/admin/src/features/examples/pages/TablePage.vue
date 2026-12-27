<script setup lang="ts">
import BasicTable from "../components/BasicTable.vue";
import ExamplePage from "../components/ExamplePage.vue";
import PaginatedTable from "../components/PaginatedTable.vue";

const { t } = useI18n();
</script>

<template>
  <ExamplePage>
    <PageSection :title="t('examples.table.basic')">
      <BasicTable />
    </PageSection>
    <PaginatedTable />
  </ExamplePage>
</template>
