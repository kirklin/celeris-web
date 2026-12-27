<script setup lang="ts">
import type { LineSeriesOption } from "echarts";
import type { ToolTipFormatterParams } from "../../../../types/echarts";
import { queryDataOverview } from "~/apis/internal/dashboard";

function tooltipItemsHtmlString(items: ToolTipFormatterParams[]) {
  return items
    .map(
      el => `<div class="content-panel">
        <p>
          <span style="background-color: ${
            el.color
          }" class="tooltip-item-icon"></span><span>${el.seriesName}</span>
        </p>
        <span class="tooltip-value">${el.value?.toLocaleString()}</span>
      </div>`,
    )
    .reverse()
    .join("");
}

function generateSeries(name: string, lineColor: string, itemBorderColor: string, data: number[]): LineSeriesOption {
  return {
    name,
    data,
    stack: "Total",
    type: "line",
    smooth: true,
    symbol: "circle",
    symbolSize: 10,
    itemStyle: {
      color: lineColor,
    },
    emphasis: {
      focus: "series",
      itemStyle: {
        color: lineColor,
        borderWidth: 2,
        borderColor: itemBorderColor,
      },
    },
    lineStyle: {
      width: 2,
      color: lineColor,
    },
    showSymbol: false,
    areaStyle: {
      opacity: 0.1,
      color: lineColor,
    },
  };
}
const loading = ref<boolean>(true);
const { getDarkMode } = useThemeSetting();
const { t } = useI18n();
const xAxis = ref<string[]>([]);
const overview = ref<Record<string, { count: number; value: number[] }>>({});

const metrics = computed(() => [
  {
    name: "users",
    title: t("page.dashboard.users"),
    icon: "tabler:user-square-rounded",
    background: getDarkMode.value ? "#3F385E" : "#F5E8FF",
    iconColor: getDarkMode.value ? "#8558D3" : "#722ED1",
    lineColor: "#722ED1",
    borderColor: "#F5E8FF",
  },
  {
    name: "conversations",
    title: t("page.dashboard.conversations"),
    icon: "tabler:messages",
    background: getDarkMode.value ? "#593E2F" : "#FFE4BA",
    iconColor: getDarkMode.value ? "#F29A43" : "#F77234",
    lineColor: "#F77234",
    borderColor: "#FFE4BA",
  },
  {
    name: "copied",
    title: t("page.dashboard.copied"),
    icon: "tabler:message",
    background: getDarkMode.value ? "#3D5A62" : "#E8FFFB",
    iconColor: getDarkMode.value ? "#6ED1CE" : "#33D1C9",
    lineColor: "#33D1C9",
    borderColor: "#E8FFFB",
  },
  {
    name: "likes",
    title: t("page.dashboard.likes"),
    icon: "tabler:thumb-up-filled",
    background: getDarkMode.value ? "#354276" : "#E8F3FF",
    iconColor: getDarkMode.value ? "#4A7FF7" : "#165DFF",
    lineColor: "#3469FF",
    borderColor: "#E8F3FF",
  },
]);
const { chartOption } = useChartOption((isDark: boolean) => {
  return {
    grid: {
      left: 0,
      right: 4,
      top: 40,
      bottom: 0,
      outerBoundsMode: "same",
      outerBoundsContain: "axisLabel",
    },
    xAxis: {
      type: "category",
      offset: 2,
      data: xAxis.value,
      boundaryGap: false,
      axisLabel: {
        color: "#4E5969",
        // Keep the first and the last label inside the chart
        // 让首尾两个标签留在图表内
        alignMinLabel: "left",
        alignMaxLabel: "right",
      },
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        show: false,
      },
      axisPointer: {
        show: true,
        lineStyle: {
          color: "#23ADFF",
          width: 2,
        },
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        show: false,
      },
      axisLabel: {
        formatter(value: number, idx: number) {
          if (idx === 0) {
            return String(value);
          }
          return `${value / 1000}k`;
        },
      },
      splitLine: {
        lineStyle: {
          color: isDark ? "#2E2E30" : "#F2F3F5",
        },
      },
    },
    tooltip: {
      trigger: "axis",
      formatter(params) {
        const [firstElement] = params as ToolTipFormatterParams[];
        return `<div>
            <p class="tooltip-title">${firstElement.axisValueLabel}</p>
            ${tooltipItemsHtmlString(params as ToolTipFormatterParams[])}
          </div>`;
      },
      className: "echarts-tooltip-custom",
    },
    series: metrics.value.map(({ name, title, lineColor, borderColor }) =>
      generateSeries(title, lineColor, borderColor, overview.value[name]?.value ?? []),
    ),
  };
});
async function fetchData() {
  loading.value = true;
  try {
    const { xAxis: labels, data } = await queryDataOverview();
    xAxis.value = labels;
    overview.value = Object.fromEntries(data.map(({ name, count, value }) => [name, { count, value }]));
  } catch {
    // The request layer has already shown the error
    // 请求层已提示错误
  } finally {
    loading.value = false;
  }
}
fetchData();
</script>

<template>
  <NSpin :show="loading" class="w-full">
    <NCard :title="t('page.dashboard.overview')">
      <NGrid cols="2 s:4" responsive="screen" :x-gap="16" :y-gap="16">
        <NGridItem v-for="item in metrics" :key="item.name">
          <NStatistic :label="item.title" tabular-nums>
            <span class="inline-block w-8 h-8 text-center align-baseline flex-center rounded mr-2" :style="{ background: item.background }">
              <CAIcon :size="20" :icon="item.icon" :color="item.iconColor" />
            </span>
            <span>{{ overview[item.name]?.count.toLocaleString() ?? "-" }}</span>
          </NStatistic>
        </NGridItem>
      </NGrid>
      <CACharts style="height: 320px; margin-top: 10px" :options="chartOption" />
    </NCard>
  </NSpin>
</template>
