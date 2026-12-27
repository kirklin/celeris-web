import type { MetricUnit } from "@celeris/api/model";

/**
 * Write numbers the way the current language does
 * 按当前语言的习惯显示数字
 */
export function useFormatMetric() {
  const { locale } = useI18n();

  function formatMetric(value: number, unit: MetricUnit, currency?: string): string {
    if (unit === "percent") {
      return new Intl.NumberFormat(locale.value, { style: "percent", maximumFractionDigits: 1 }).format(value / 100);
    }
    return new Intl.NumberFormat(locale.value, unit === "currency"
      ? { style: "currency", currency, maximumFractionDigits: 0 }
      : {}).format(value);
  }

  // Short enough for an axis: 12K, 1.2 万
  // 适合坐标轴的简短写法：12K、1.2 万
  function formatCompact(value: number): string {
    return new Intl.NumberFormat(locale.value, { notation: "compact", maximumFractionDigits: 1 }).format(value);
  }

  function formatDate(date: string): string {
    return new Intl.DateTimeFormat(locale.value, { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(date));
  }

  return { formatMetric, formatCompact, formatDate };
}
