<script setup lang="ts">
import type { OverviewMetric } from "@celeris/api/model";
import type { EChartsOption } from "echarts";
import { useThemeTokens } from "@celeris/vue";
import { useQuery } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import { useFormatMetric } from "../useFormatMetric";
import GrowthRate from "./GrowthRate.vue";

const { t } = useI18n();
const { isMobile } = useScreen();
const tokens = useThemeTokens();
const { formatMetric, formatCompact, formatDate } = useFormatMetric();
const { data, isPending } = useQuery(api.queries.dataOverview());

const selected = ref<OverviewMetric>("users");
const metric = computed(() => data.value?.metrics.find(({ name }) => name === selected.value));

const option = computed<EChartsOption>(() => ({
  grid: { top: 24, right: 24, bottom: 32, left: 56 },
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
  <PageSection :title="t('dashboard.overview')" :description="t('dashboard.last30Days')">
    <!-- The metrics are the tabs of the chart below them. 指标就是下方图表的标签页 -->
    <div class="overflow-hidden rounded-lg border border-border">
      <div class="grid grid-cols-2 gap-px border-b border-border bg-border md:grid-cols-4" role="tablist" :aria-label="t('dashboard.overview')">
        <NSkeleton v-for="index in isPending ? 4 : 0" :key="index" height="86px" :sharp="true" />
        <button
          v-for="{ name, unit, count, growth } in data?.metrics"
          :key="name"
          type="button"
          role="tab"
          :aria-selected="name === selected"
          class="relative flex flex-col bg-panel px-4 py-3 text-left transition-colors focus-visible:-outline-offset-2"
          :class="name === selected ? 'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary' : 'hover:bg-sunken'"
          @click="selected = name"
        >
          <span class="block text-sm" :class="{ 'text-muted-foreground': name !== selected }">{{ t(`dashboard.metrics.${name}`) }}</span>
          <span class="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span class="text-2xl font-medium">{{ formatMetric(count, unit) }}</span>
            <GrowthRate :value="growth" />
          </span>
        </button>
      </div>
      <CAChart :option="option" height="280px" />
    </div>
  </PageSection>
</template>
