import type { ThemeTokens } from "./tokens";
import { colord } from "colord";

/**
 * The theme object for ECharts. It is plain data, so every wrapper of ECharts can take it.
 * 传给 ECharts 的主题对象。它只是普通数据，任何框架的 ECharts 封装都可以使用。
 */
export function createChartTheme(tokens: ThemeTokens) {
  const axis = {
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: tokens.mutedForeground, fontSize: 12 },
    splitLine: { lineStyle: { color: tokens.border } },
  };

  return {
    // One hue is enough: the theme colour, lighter shades of it, then gray
    // 只使用一种色相：主题颜色、较浅的同色，最后是灰色
    color: [tokens.primary, colord(tokens.primary).alpha(0.55).toRgbString(), tokens.subtleForeground, colord(tokens.primary).alpha(0.28).toRgbString()],
    backgroundColor: "transparent",
    textStyle: { fontFamily: "inherit" },
    categoryAxis: axis,
    valueAxis: axis,
    line: { showSymbol: false, symbolSize: 6, lineStyle: { width: 1.5 } },
    bar: { barMaxWidth: 24 },
    legend: { textStyle: { color: tokens.mutedForeground }, icon: "circle", itemWidth: 8, itemHeight: 8 },
    tooltip: {
      backgroundColor: tokens.popover,
      borderColor: tokens.border,
      borderWidth: 1,
      padding: [8, 12],
      extraCssText: "border-radius: 8px; box-shadow: 0 4px 16px rgb(0 0 0 / 0.08);",
      textStyle: { color: tokens.foreground, fontSize: 13, fontWeight: 400 },
      axisPointer: { lineStyle: { color: tokens.input }, crossStyle: { color: tokens.input } },
    },
  };
}
