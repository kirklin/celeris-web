<script setup lang="ts">
import DataCard from "~/component/Card/src/DataCard.vue";
import CardInnerIcon from "~/pages/dashboard/components/CardInnerIcon.vue";

const { t } = useI18n();
</script>

<template>
  <NGrid cols="2" item-responsive responsive="screen" :x-gap="16" :y-gap="16">
    <NGridItem>
      <!--  API余额监控：使用 "API Balance Monitoring" 来清晰地表达对API余额的追踪和监控。 -->
      <DataCard :title="t('page.dashboard.balance')" centered currency="CNY" :val="64">
        <template #icon>
          <CardInnerIcon icon-name="material-symbols:account-balance-wallet-outline-rounded" container />
        </template>
      </DataCard>
    </NGridItem>
    <NGridItem>
      <!--  错误率分析：使用 "Error Rate Analysis" 来表示关注Chatbot互动中的错误率，并进行相应的分析。 -->
      <DataCard :title="t('page.dashboard.errors')" centered :val="32">
        <template #icon>
          <CardInnerIcon icon-name="tabler:face-id-error" container />
        </template>
      </DataCard>
    </NGridItem>
  </NGrid>
</template>

<style scoped>

</style>
