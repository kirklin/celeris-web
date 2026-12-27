<script setup lang="ts">
import DataOverview from "../components/DataOverview.vue";
import ModelUsage from "../components/ModelUsage.vue";
import UserAnalysis from "../components/UserAnalysis.vue";
</script>

<template>
  <PageContainer>
    <DataOverview />
    <UserAnalysis />
    <ModelUsage />
  </PageContainer>
</template>
