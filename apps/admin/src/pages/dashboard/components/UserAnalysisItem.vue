<script setup lang="ts">
import type { ToolTipFormatterParams } from "../../../../types/echarts";
import { useThemeVars } from "@celeris/ca-components";
import { isNil } from "@celeris/utils";
import { queryUserAnalysisData } from "~/apis/internal/dashboard";
import { DataInsightCard } from "~/component/Card";
import CardInnerIcon from "~/pages/dashboard/components/CardInnerIcon.vue";

const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  quota: {
    type: String,
    default: "",
  },
  chartType: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "",
  },
});

const loading = ref<boolean>(true);
const count = ref<number>();
const growth = ref(100);
const chartData = ref<number[]>([]);
const themeVariables = useThemeVars();
const { chartOption } = useChartOption(() => {
  return {
    grid: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    },
    xAxis: {
      type: "category",
      show: false,
    },
    yAxis: {
      show: false,
    },
    tooltip: {
      show: true,
      trigger: "axis",
      formatter(params) {
        const [firstElement] = params as ToolTipFormatterParams[];
        if (isNil(firstElement)) {
          return "";
        }
        const value = Number(firstElement.value);
        count.value = value;
        return `<p class="tooltip-title">${value.toLocaleString()}</p>`;
      },
    },
    series: [
      {
        data: chartData.value,
        ...(props.chartType === "bar"
          ? {
              itemStyle: {
                color: ({ dataIndex }: { dataIndex: number }) =>
                  dataIndex % 2 ? themeVariables.value.primaryColor : themeVariables.value.warningColor,
              },
              type: "bar",
              barWidth: 7,
              barGap: "0",
            }
          : {
              type: "line",
              showSymbol: false,
              smooth: true,
              lineStyle: {
                color: themeVariables.value.primaryColor,
              },
            }),
      },
    ],
  };
});
async function fetchData(params: { quota: string }) {
  loading.value = true;
  try {
    const data = await queryUserAnalysisData(params);
    count.value = data.count;
    growth.value = data.growth;
    chartData.value = data.chartData.data.value;
  } catch {
    // The request layer has already shown the error
    // 请求层已提示错误
  } finally {
    loading.value = false;
  }
}
fetchData({ quota: props.quota });
</script>

<template>
  <NSpin :show="loading" class="w-full">
    <DataInsightCard :title="title" :data-count="count" :chart-height="150">
      <template #icon>
        <CardInnerIcon :icon-name="icon" container />
      </template>
      <template #chart>
        <CACharts :options="chartOption" />
      </template>
    </DataInsightCard>
  </NSpin>
</template>

<style scoped>

</style>
