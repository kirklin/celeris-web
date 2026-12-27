import type { ColumnDef, TableFeatures } from "@tanstack/vue-table";
import { CAIcon } from "@celeris/vue";
import { createColumnHelper } from "@tanstack/vue-table";

export interface TestCase {
  id: number;
  input: string;
  expected: string;
  isPassed: boolean;
}

/**
 * The columns both table examples share. The table itself only knows data, all markup is defined here.
 * 两个表格示例共用的列。表格本身只处理数据，所有显示内容都在此定义。
 */
export function useTestCaseColumns<Features extends TableFeatures>(): ColumnDef<Features, TestCase, any>[] {
  const { t } = useI18n();
  const columnHelper = createColumnHelper<object, TestCase>();

  const columns = columnHelper.columns([
    columnHelper.accessor("input", {
      header: () => t("examples.table.input"),
      cell: info => info.getValue(),
    }),
    columnHelper.accessor("expected", {
      header: () => t("examples.table.expected"),
      cell: info => info.getValue(),
    }),
    columnHelper.accessor("isPassed", {
      header: () => t("examples.table.status"),
      cell: info => renderStatus(info.getValue()),
    }),
  ]);

  // The columns use no feature at all, so they fit into every table
  // 这些列没有用到任何额外功能，因此适用于所有表格
  return columns as unknown as ColumnDef<Features, TestCase, any>[];

  // An icon and a word, so that the status does not depend on the colour
  // 同时显示图标和文字，不只依赖颜色表示状态
  function renderStatus(isPassed: boolean) {
    return h("span", { class: "flex items-center gap-1.5 whitespace-nowrap" }, [
      h(CAIcon, {
        icon: isPassed ? "icon-[tabler--circle-check]" : "icon-[tabler--circle-x]",
        class: isPassed ? "text-success" : "text-error",
      }),
      t(isPassed ? "examples.table.passed" : "examples.table.failed"),
    ]);
  }
}
