<script setup lang="ts">
import type { OverviewMetric } from "@celeris/api/model";
import { useQuery } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import MetricBlock from "../components/MetricBlock.vue";
import MetricTrend from "../components/MetricTrend.vue";
import ModelShare from "../components/ModelShare.vue";
import ModelUsage from "../components/ModelUsage.vue";
import UserAnalysis from "../components/UserAnalysis.vue";

const { t } = useI18n();
const { data: overview } = useQuery(api.queries.dataOverview());
const { data: usage } = useQuery(api.queries.apiUsage());

const names: OverviewMetric[] = ["users", "conversations", "copied", "likes"];
const metrics = computed(() => names.map(name => ({ name, metric: overview.value?.metrics.find(item => item.name === name) })));
</script>

<template>
  <PageContainer>
    <!-- Every block sits on the same grid of four columns, so the edges line up all the way down -->
    <!-- 所有区块使用同一个四列网格，上下边缘始终对齐 -->
    <p class="px-1 text-sm text-muted-foreground">
      {{ t("dashboard.last30Days") }}
    </p>
    <div class="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
      <MetricBlock
        v-for="{ name, metric } in metrics"
        :key="name"
        :label="t(`dashboard.metrics.${name}`)"
        :value="metric?.count"
        :unit="metric?.unit"
        :growth="metric?.growth"
      />

      <MetricTrend class="col-span-2 xl:col-span-3" />
      <ModelShare class="col-span-2 xl:col-span-1" />

      <UserAnalysis />

      <ModelUsage class="col-span-2 xl:col-span-3" />
      <div class="col-span-2 grid grid-cols-2 gap-3 md:gap-4 xl:col-span-1 xl:grid-cols-1">
        <MetricBlock :label="t('dashboard.balance')" :value="usage?.balance" unit="currency" :currency="usage?.currency" />
        <MetricBlock :label="t('dashboard.errorsToday')" :value="usage?.errors" :is-alert="Boolean(usage?.errors)" />
      </div>
    </div>
  </PageContainer>
</template>
