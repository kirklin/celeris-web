<script setup lang="ts">
import { defineAsyncComponent } from "vue";

defineProps({
  options: {
    type: Object,
    default() {
      return {};
    },
  },
  autoResize: {
    type: Boolean,
    default: true,
  },
  width: {
    type: String,
    default: "100%",
  },
  height: {
    type: String,
    default: "100%",
  },
});

// ECharts is by far the largest dependency, so it is only downloaded by the pages that show a chart
// ECharts 是体积最大的依赖，只有展示图表的页面才会下载
const VCharts = defineAsyncComponent(() => import("./vueEchartsChunk"));
</script>

<template>
  <VCharts
    v-bind="$attrs"
    :option="options"
    :autoresize="autoResize"
    :style="{ width, height }"
  />
</template>

<style scoped>

</style>
