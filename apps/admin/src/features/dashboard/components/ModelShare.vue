<script setup lang="ts">
import type { EChartsOption } from "echarts";
import { createChartTheme } from "@celeris/theme";
import { useThemeTokens } from "@celeris/vue";
import { useQuery } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import { useFormatMetric } from "../useFormatMetric";

const { t } = useI18n();
const tokens = useThemeTokens();
const { formatMetric } = useFormatMetric();
const { data } = useQuery(api.queries.apiUsage());

const total = computed(() => data.value?.models.reduce((sum, { calls }) => sum + calls, 0) ?? 0);

// The largest share first, so the strongest colour stands for the most used model
// 占比最大的排在最前，颜色最深的就是使用最多的模型
const shares = computed(() => {
  const { color } = createChartTheme(tokens.value);
  return [...data.value?.models ?? []]
    .sort((a, b) => b.calls - a.calls)
    .map(({ model, calls }, index) => ({ model, calls, color: color[index % color.length], percent: calls / total.value * 100 }));
});

const option = computed<EChartsOption>(() => ({
  tooltip: { trigger: "item", confine: true, valueFormatter: value => formatMetric(Number(value), "count") },
  series: [{
    type: "pie",
    name: t("dashboard.calls"),
    radius: ["72%", "96%"],
    label: { show: false },
    emphasis: { scale: false },
    itemStyle: { borderColor: tokens.value.panel, borderWidth: 2, borderRadius: 4 },
    data: shares.value.map(({ model, calls, color }) => ({ name: model, value: calls, itemStyle: { color } })),
  }],
}));
</script>

<template>
  <PageSection :title="t('dashboard.calls')">
    <div class="flex items-center gap-6 max-md:flex-wrap max-md:justify-center md:max-xl:justify-center xl:flex-col xl:gap-4">
      <div class="relative size-40 shrink-0">
        <CAChart :option="option" />
        <span v-if="total" class="pointer-events-none absolute inset-0 flex items-center justify-center text-xl font-medium">{{ formatMetric(total, "count") }}</span>
      </div>
      <ul class="flex w-full max-w-80 flex-col gap-2 text-sm">
        <li v-for="{ model, color, percent } in shares" :key="model" class="flex items-center gap-2">
          <span class="size-2 shrink-0 rounded-full" :style="{ backgroundColor: color }" />
          <span class="min-w-0 flex-1 truncate text-muted-foreground">{{ model }}</span>
          <span class="tabular-nums">{{ formatMetric(percent, "percent") }}</span>
        </li>
      </ul>
    </div>
  </PageSection>
</template>
