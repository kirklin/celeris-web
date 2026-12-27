import type { MetricUnit, Trend } from "@celeris/api/model";

const DAY = 24 * 60 * 60 * 1000;

interface TrendOptions<Name extends string> {
  name: Name;
  unit?: MetricUnit;
  /**
   * The usual value of a day
   * 每天的常规数值
   */
  base: number;
  /**
   * How far a day may be away from the usual value, as a share of it
   * 每天的数值相对常规数值的最大波动比例
   */
  spread?: number;
  days: number;
}

/**
 * The last days as `YYYY-MM-DD`, today included
 * 最近几天的日期（包含今天），格式为 `YYYY-MM-DD`
 */
export function getRecentDates(days: number): string[] {
  return Array.from({ length: days }, (_, index) => new Date(getDayNumber() * DAY - (days - 1 - index) * DAY).toISOString().slice(0, 10));
}

/**
 * Make up a metric. The numbers depend on the day only, so they stay the same after a reload.
 * 生成一项模拟指标。数值只与日期有关，刷新页面后保持不变。
 */
export function createTrend<Name extends string>({ name, unit = "count", base, spread = 0.25, days }: TrendOptions<Name>): Trend<Name> {
  const values = Array.from({ length: days * 2 }, (_, index) => {
    const day = getDayNumber() - (days * 2 - 1 - index);
    // Business goes up slowly, and down at weekends
    // 整体缓慢上升，周末下降
    const growth = 1 + index / days * spread * 0.4;
    const weekend = unit !== "percent" && [2, 3].includes(day % 7) ? 1 - spread : 1;
    const noise = 1 + (getNoise(name, day) - 0.5) * spread;
    return base * growth * weekend * noise;
  });
  const previous = summarize(values.slice(0, days), unit);
  const current = summarize(values.slice(days), unit);
  return {
    name,
    unit,
    count: round(current, unit),
    growth: Math.round((current / previous - 1) * 1000) / 10,
    values: values.slice(days).map(value => round(value, unit)),
  };
}

function summarize(values: number[], unit: MetricUnit): number {
  const total = values.reduce((sum, value) => sum + value, 0);
  return unit === "percent" ? total / values.length : total;
}

function round(value: number, unit: MetricUnit): number {
  return unit === "count" ? Math.round(value) : Math.round(value * 10) / 10;
}

function getDayNumber(): number {
  return Math.floor(Date.now() / DAY);
}

/**
 * A number between 0 and 1 that is always the same for a name and a day
 * 返回 0 到 1 之间的数，名称和日期相同时结果始终相同
 */
function getNoise(name: string, day: number): number {
  let hash = day;
  for (const character of name) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 0x5BD1E995);
    hash ^= hash >>> 15;
  }
  return (hash >>> 0) / 2 ** 32;
}
