import { formatToDate, getDaysAgo } from "@celeris/core/utils";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

/**
 * Times the way people say them, always in step with the clock
 * 以日常的说法显示时间，并随时钟更新
 */
export function useFormatTime() {
  const { t, locale } = useI18n();
  const now = useNow({ scheduler: update => useIntervalFn(update, MINUTE) });

  const formatClock = (time: number) => formatToDate(time, "HH:mm");

  /**
   * The day alone: today, yesterday, December 24
   * 只显示日期：今天、昨天、12月24日
   */
  function formatDay(time: number): string {
    const days = getDaysAgo(time, now.value.getTime());
    if (days === 0 || days === 1) {
      return t(days ? "common.yesterday" : "common.today");
    }
    const isThisYear = new Date(time).getFullYear() === now.value.getFullYear();
    return new Intl.DateTimeFormat(locale.value, { year: isThisYear ? undefined : "numeric", month: "short", day: "numeric" }).format(time);
  }

  /**
   * The exact moment: the time for today, the day and the time for anything before
   * 准确的时刻：今天只显示时间，更早显示日期和时间
   */
  function formatMoment(time: number): string {
    return getDaysAgo(time, now.value.getTime()) === 0 ? formatClock(time) : `${formatDay(time)} ${formatClock(time)}`;
  }

  /**
   * As short as it gets, for lists: the time for today, the day for anything before
   * 列表中使用的最短形式：今天显示时间，更早显示日期
   */
  function formatShort(time: number): string {
    return getDaysAgo(time, now.value.getTime()) === 0 ? formatClock(time) : formatDay(time);
  }

  /**
   * How long ago within the last hour, the day and the time for anything before
   * 一小时内显示距今多久，更早显示日期和时间
   */
  function formatRelative(time: number): string {
    // The clock only ticks once a minute, what just happened may lie ahead of it
    // 时钟每分钟更新一次，刚刚发生的事可能比它更晚
    const elapsed = now.value.getTime() - time;
    if (elapsed < MINUTE) {
      return t("common.justNow");
    }
    if (elapsed < HOUR) {
      return t("common.minutesAgo", { count: Math.floor(elapsed / MINUTE) });
    }
    return `${formatDay(time)} ${formatClock(time)}`;
  }

  return { now, formatClock, formatDay, formatMoment, formatShort, formatRelative };
}
