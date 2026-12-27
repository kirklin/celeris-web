<script setup lang="ts">
import type { Trend } from "@celeris/api/model";
import type { EChartsOption } from "echarts";
import { useQuery } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import { useFormatMetric } from "../useFormatMetric";
import GrowthRate from "./GrowthRate.vue";

const { t } = useI18n();
const { formatMetric, formatDate } = useFormatMetric();
const { data, isPending } = useQuery(api.queries.userAnalysis());

// Percentages are a level, so they are drawn as a line. Amounts add up, so they are drawn as bars
// 百分比表示水平，使用折线；数量可以累加，使用柱形
function createOption({ name, unit, values }: Trend): EChartsOption {
  return {
    grid: { top: 8, right: 0, bottom: 0, left: 0 },
    tooltip: {
      trigger: "axis",
      confine: true,
      valueFormatter: value => formatMetric(Number(value), unit, data.value?.currency),
    },
    xAxis: { type: "category", data: data.value?.dates.map(formatDate), show: false },
    yAxis: { type: "value", show: false, scale: unit === "percent" },
    series: [{
      type: unit === "percent" ? "line" : "bar",
      name: t(`dashboard.metrics.${name}`),
      data: values,
      itemStyle: unit === "percent" ? undefined : { borderRadius: [2, 2, 0, 0] },
    }],
  };
}

const metrics = computed(() => data.value?.metrics.map(metric => ({ ...metric, option: createOption(metric) })));
</script>

<template>
  <PageSection :title="t('dashboard.users')">
    <div class="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 2xl:grid-cols-4">
      <NSkeleton v-for="index in isPending ? 4 : 0" :key="index" height="154px" :sharp="true" />
      <div v-for="{ name, unit, count, growth, option } in metrics" :key="name" class="bg-panel p-4">
        <div class="text-sm text-muted-foreground">
          {{ t(`dashboard.metrics.${name}`) }}
        </div>
        <div class="mt-1 flex items-baseline gap-2">
          <span class="text-xl font-medium">{{ formatMetric(count, unit, data?.currency) }}</span>
          <GrowthRate :value="growth" />
        </div>
        <CAChart :option="option" height="64px" class="mt-3" />
      </div>
    </div>
  </PageSection>
</template>
