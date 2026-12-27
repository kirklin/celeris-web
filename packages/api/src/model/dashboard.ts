/**
 * What a number stands for, which decides how it is shown
 * 数值的含义，决定了它的显示方式
 */
export type MetricUnit = "count" | "percent" | "currency";

/**
 * A number and how it developed
 * 一项指标及其变化趋势
 */
export interface Trend<Name extends string = string> {
  name: Name;
  unit: MetricUnit;
  /**
   * The total of the period, or the average when the unit is `percent`
   * 周期内的合计，单位为 `percent` 时为平均值
   */
  count: number;
  /**
   * Change against the period before, in percent
   * 与上一周期相比的变化，单位为百分比
   */
  growth: number;
  /**
   * One value per day
   * 每天的数值
   */
  values: number[];
}

export type OverviewMetric = "users" | "conversations" | "copied" | "likes";
export type UserMetric = "satisfaction" | "spending" | "sharing" | "growth";

export interface DataOverview {
  /**
   * The days, as `YYYY-MM-DD`
   * 日期，格式为 `YYYY-MM-DD`
   */
  dates: string[];
  metrics: Trend<OverviewMetric>[];
}

export interface UserAnalysis {
  dates: string[];
  /**
   * Currency of the amounts, as an ISO 4217 code
   * 金额的货币，ISO 4217 代码
   */
  currency: string;
  metrics: Trend<UserMetric>[];
}

export interface ModelPerformance {
  model: string;
  /**
   * Number of calls
   * 调用次数
   */
  calls: number;
  /**
   * Average response time in milliseconds
   * 平均响应时间，单位为毫秒
   */
  responseTime: number;
  /**
   * Failed calls, in percent
   * 错误率，单位为百分比
   */
  errorRate: number;
  /**
   * Satisfied users, in percent
   * 用户满意度，单位为百分比
   */
  satisfaction: number;
}

export interface ApiUsage {
  /**
   * What is left on the account
   * 账户余额
   */
  balance: number;
  /**
   * Currency of the balance, as an ISO 4217 code
   * 余额的货币，ISO 4217 代码
   */
  currency: string;
  /**
   * Failed calls today
   * 今日错误数
   */
  errors: number;
  models: ModelPerformance[];
}
