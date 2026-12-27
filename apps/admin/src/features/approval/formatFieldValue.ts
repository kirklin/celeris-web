import type { ApprovalField } from "@celeris/api/model";
import { formatToDate } from "@celeris/core/utils";

export type FieldValue = string | number | [number, number] | null;

/**
 * What was filled in, the way it is shown to the people who approve it
 * 将填写的内容转换为审批人看到的文字
 */
export function formatFieldValue(type: ApprovalField["type"], value: FieldValue, locale: string): string {
  if (value === null || value === "") {
    return "";
  }
  if (type === "money") {
    return new Intl.NumberFormat(locale, { style: "currency", currency: "CNY", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(Number(value));
  }
  if (type === "date") {
    return formatToDate(Number(value));
  }
  if (Array.isArray(value)) {
    return value.map(date => formatToDate(date)).join(" - ");
  }
  return String(value).trim();
}
