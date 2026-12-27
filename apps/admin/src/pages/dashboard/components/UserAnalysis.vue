<script setup lang="ts">
import UserAnalysisItem from "~/pages/dashboard/components/UserAnalysisItem.vue";

const { t } = useI18n();
</script>

<template>
  <NGrid cols="1 s:2 xl:4" responsive="screen" :x-gap="16" :y-gap="16">
    <NGridItem>
      <UserAnalysisItem :title="t('page.dashboard.satisfaction')" chart-type="line" quota="user-heart" icon="tabler:user-heart" />
    </NGridItem>
    <NGridItem>
      <UserAnalysisItem :title="t('page.dashboard.spending')" chart-type="line" quota="user-dollar" icon="tabler:user-dollar" />
    </NGridItem>
    <NGridItem>
      <UserAnalysisItem :title="t('page.dashboard.sharing')" chart-type="line" quota="user-share" icon="tabler:user-share" />
    </NGridItem>
    <NGridItem>
      <UserAnalysisItem :title="t('page.dashboard.growth')" chart-type="bar" quota="user-up" icon="tabler:user-up" />
    </NGridItem>
  </NGrid>
</template>

<style scoped>

</style>
