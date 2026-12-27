<script setup lang="ts">
import type { OverviewMetric } from "@celeris/api/model";
import type { EChartsOption } from "echarts";
import { useThemeTokens } from "@celeris/vue";
import { useQuery } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import { useFormatMetric } from "../useFormatMetric";

const { t } = useI18n();
const { isMobile } = useScreen();
const tokens = useThemeTokens();
const { formatMetric, formatCompact, formatDate } = useFormatMetric();
const { data } = useQuery(api.queries.dataOverview());

const selected = ref<OverviewMetric>("users");
const metric = computed(() => data.value?.metrics.find(({ name }) => name === selected.value));
const metricOptions = computed(() => data.value?.metrics.map(({ name }) => ({ value: name, label: t(`dashboard.metrics.${name}`) })) ?? []);

const option = computed<EChartsOption>(() => ({
  grid: { top: 12, right: 12, bottom: 24, left: 44 },
  tooltip: {
    trigger: "axis",
    valueFormatter: value => formatMetric(Number(value), metric.value?.unit ?? "count"),
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: data.value?.dates.map(formatDate),
    axisLabel: { interval: isMobile.value ? 9 : 4 },
  },
  yAxis: { type: "value", splitNumber: 4, scale: true, axisLabel: { formatter: formatCompact } },
  series: metric.value && [{
    type: "line",
    name: t(`dashboard.metrics.${metric.value.name}`),
    data: metric.value.values,
    areaStyle: {
      color: {
        type: "linear",
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [{ offset: 0, color: tokens.value.primarySoft }, { offset: 1, color: "transparent" }],
      },
    },
  }],
}));
</script>

<template>
  <PageSection :title="t('dashboard.trend')">
    <template #extra>
      <CASegmented v-model="selected" :options="metricOptions" :label="t('dashboard.trend')" />
    </template>
    <CAChart :option="option" height="260px" />
  </PageSection>
</template>
