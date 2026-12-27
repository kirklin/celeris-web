import dayjs from "dayjs";

// Date-time and date format constants
// 日期时间与日期的格式常量
const DATE_TIME_FORMAT = "YYYY-MM-DD HH:mm:ss";
const DATE_FORMAT = "YYYY-MM-DD";

/**
 * Formats a date to a specific date-time format.
 * 将日期格式化为日期时间字符串。
 * @param date - The date to be formatted. 要格式化的日期。
 * @param format - The desired date-time format. 日期时间格式。
 * @returns The formatted date-time string. 格式化后的日期时间字符串。
 */
export function formatToDateTime(date?: dayjs.ConfigType, format = DATE_TIME_FORMAT): string {
  return dayjs(date).format(format);
}

/**
 * Formats a date to a specific date format.
 * 将日期格式化为日期字符串。
 * @param date - The date to be formatted. 要格式化的日期。
 * @param format - The desired date format. 日期格式。
 * @returns The formatted date string. 格式化后的日期字符串。
 */
export function formatToDate(date?: dayjs.ConfigType, format = DATE_FORMAT): string {
  return dayjs(date).format(format);
}
