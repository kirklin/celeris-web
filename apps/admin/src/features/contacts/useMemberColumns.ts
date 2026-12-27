import type { Member } from "@celeris/api/model";
import type { ColumnDef, TableFeatures } from "@tanstack/vue-table";
import type { VNode } from "vue";
import { createColumnHelper } from "@tanstack/vue-table";
import { NCheckbox } from "naive-ui";
import NameAvatar from "~/shared/components/NameAvatar.vue";
import { useOrganizationStore } from "~/stores/organization";
import MemberStatusText from "./components/MemberStatusText.vue";

interface MemberColumnOptions {
  onOpen: (member: Member) => void;
  renderActions: (member: Member) => VNode;
}

/**
 * The columns of the member table. The table itself only knows data, all markup is defined here.
 * 成员表格的列。表格本身只处理数据，所有显示内容都在此定义。
 */
export function useMemberColumns<Features extends TableFeatures>({ onOpen, renderActions }: MemberColumnOptions): ColumnDef<Features, Member, any>[] {
  const { t } = useI18n();
  const organizationStore = useOrganizationStore();
  const columnHelper = createColumnHelper<any, Member>();

  const columns = columnHelper.columns([
    columnHelper.display({
      id: "select",
      header: ({ table }) => h(NCheckbox, {
        "checked": table.getIsAllPageRowsSelected(),
        "indeterminate": table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected(),
        "aria-label": t("contacts.members.selectAll"),
        "onUpdate:checked": (isChecked: boolean) => table.toggleAllPageRowsSelected(isChecked),
      }),
      cell: ({ row }) => h(NCheckbox, {
        "checked": row.getIsSelected(),
        "disabled": !row.getCanSelect(),
        "aria-label": t("contacts.members.select", { name: row.original.name }),
        "onUpdate:checked": (isChecked: boolean) => row.toggleSelected(isChecked),
      }),
    }),
    columnHelper.accessor("name", {
      header: () => t("contacts.members.name"),
      cell: ({ row: { original: member } }) => h("button", {
        type: "button",
        class: "flex items-center gap-2.5 text-left hover:text-link",
        onClick: () => onOpen(member),
      }, [
        h(NameAvatar, { name: member.name, size: 28 }),
        h("span", { class: "whitespace-nowrap" }, member.name),
      ]),
    }),
    columnHelper.accessor("title", {
      header: () => t("contacts.members.jobTitle"),
      cell: info => h("span", { class: "whitespace-nowrap" }, info.getValue()),
    }),
    columnHelper.accessor("departmentId", {
      header: () => t("contacts.members.department"),
      cell: info => h("span", { class: "whitespace-nowrap" }, organizationStore.getDepartmentName(info.getValue())),
    }),
    columnHelper.accessor("phone", {
      header: () => t("contacts.members.phone"),
      cell: info => h("span", { class: "whitespace-nowrap tabular-nums" }, info.getValue()),
    }),
    columnHelper.accessor("status", {
      header: () => t("contacts.members.statusTitle"),
      cell: info => h(MemberStatusText, { status: info.getValue() }),
    }),
    columnHelper.display({
      id: "actions",
      header: () => h("span", { class: "sr-only" }, t("contacts.members.actions")),
      cell: ({ row }) => renderActions(row.original),
    }),
  ]);

  return columns as unknown as ColumnDef<Features, Member, any>[];
}
