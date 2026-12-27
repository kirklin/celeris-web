<script setup lang="ts">
import type { EChartsOption } from "echarts";
import { createChartTheme } from "@celeris/theme";
import { computed, defineAsyncComponent } from "vue";
import { useThemeTokens } from "../naive/themeContext";

withDefaults(defineProps<{
  option: EChartsOption;
  height?: string;
}>(), {
  height: "100%",
});

// ECharts is by far the largest dependency, so it is only downloaded by the pages that show a chart
// ECharts 是体积最大的依赖，只有展示图表的页面才会下载
const VCharts = defineAsyncComponent(() => import("./echartsChunk"));

const tokens = useThemeTokens();
const theme = computed(() => createChartTheme(tokens.value));
</script>

<template>
  <div :style="{ height }">
    <VCharts :option="option" :theme="theme" autoresize class="size-full" />
  </div>
</template>
