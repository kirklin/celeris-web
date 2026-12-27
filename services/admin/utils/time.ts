export const MINUTE = 60 * 1000;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

/**
 * A moment some days from today, so that the demo is never out of date
 * 相对今天的某个时刻，演示数据因此不会过期
 *
 * @param days Days from today, negative for the past 距今天的天数，负数表示过去
 * @param time The time of the day, as `HH:mm` 当天的时间，格式为 `HH:mm`
 */
export function getTimeOfDay(days: number, time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(Date.now() + days * DAY);
  date.setHours(hours, minutes, 0, 0);
  return date.getTime();
}

/**
 * A day some days from today, as `YYYY-MM-DD`
 * 相对今天的某一天，格式为 `YYYY-MM-DD`
 */
export function getDateFromToday(days: number): string {
  return new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
}
