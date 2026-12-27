<script setup lang="ts">
import type { Trend, UserMetric } from "@celeris/api/model";
import type { EChartsOption } from "echarts";
import { useQuery } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import { useFormatMetric } from "../useFormatMetric";
import MetricBlock from "./MetricBlock.vue";

const { t } = useI18n();
const { formatMetric, formatDate } = useFormatMetric();
const { data } = useQuery(api.queries.userAnalysis());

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

const names: UserMetric[] = ["satisfaction", "spending", "sharing", "growth"];
const metrics = computed(() => names.map((name) => {
  const metric = data.value?.metrics.find(item => item.name === name);
  return { name, metric, option: metric && createOption(metric) };
}));
</script>

<template>
  <MetricBlock
    v-for="{ name, metric, option } in metrics"
    :key="name"
    :label="t(`dashboard.metrics.${name}`)"
    :value="metric?.count"
    :unit="metric?.unit"
    :currency="data?.currency"
    :growth="metric?.growth"
  >
    <div class="mt-3 h-16">
      <CAChart v-if="option" :option="option" />
    </div>
  </MetricBlock>
</template>
