// Loaded only when a page renders a chart, see Charts.vue.
// Register just what the charts in the app need. A missing chart or component is reported by ECharts in the console:
// import it here and add it to `use`. https://echarts.apache.org/handbook/en/basics/import/
// 仅在页面渲染图表时加载，见 Charts.vue。
// 只注册用到的图表和组件。缺少时 ECharts 会在控制台提示，在此处引入并加到 `use` 中即可。
import { BarChart, LineChart, PieChart, RadarChart, ScatterChart } from "echarts/charts";
import {
  DatasetComponent,
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
  VisualMapComponent,
} from "echarts/components";
import { use } from "echarts/core";
import { LabelLayout, UniversalTransition } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";
import VueECharts from "vue-echarts";

use([
  CanvasRenderer,

  BarChart,
  LineChart,
  PieChart,
  RadarChart,
  ScatterChart,

  DatasetComponent,
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
  VisualMapComponent,

  LabelLayout,
  UniversalTransition,
]);

export default VueECharts;
