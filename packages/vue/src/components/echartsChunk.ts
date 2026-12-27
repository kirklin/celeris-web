// Loaded only when a page renders a chart, see CAChart.vue.
// Register just what the charts in the app need. A missing chart or component is reported by ECharts in the console:
// import it here and add it to `use`. https://echarts.apache.org/handbook/en/basics/import/
// 仅在页面渲染图表时加载，见 CAChart.vue。
// 只注册用到的图表和组件。缺少时 ECharts 会在控制台提示，在此处引入并加到 `use` 中即可。
import { BarChart, LineChart, PieChart } from "echarts/charts";
import { DatasetComponent, GridComponent, LegendComponent, TooltipComponent } from "echarts/components";
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import VueECharts from "vue-echarts";

use([
  CanvasRenderer,

  BarChart,
  LineChart,
  PieChart,

  DatasetComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
]);

export default VueECharts;
