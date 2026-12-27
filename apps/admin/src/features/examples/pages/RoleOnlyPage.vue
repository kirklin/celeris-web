<script setup lang="ts">
import ExamplePage from "../components/ExamplePage.vue";

const { t } = useI18n();
</script>

<template>
  <ExamplePage back-to="ExamplePermission">
    <PageSection :description="t('examples.permission.rolePageHint')" />
  </ExamplePage>
</template>
