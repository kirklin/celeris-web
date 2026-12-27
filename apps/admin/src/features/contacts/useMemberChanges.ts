import type { MemberStatus } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";

/**
 * Changes to one or several members, with the questions and messages that go with them
 * 对一位或多位成员的操作，包括相应的确认和提示
 */
export function useMemberChanges() {
  const { t } = useI18n();
  const dialog = useDialog();
  const message = useMessage();
  const organizationStore = useOrganizationStore();

  async function changeStatus(ids: string[], status: MemberStatus): Promise<void> {
    await organizationStore.changeMembers(ids, { status });
    message.success(t(status === "suspended" ? "contacts.members.suspended" : "contacts.members.restored"));
  }

  async function changeDepartment(ids: string[], departmentId: string): Promise<void> {
    await organizationStore.changeMembers(ids, { departmentId });
    message.success(t("contacts.members.moved", { department: organizationStore.getDepartmentName(departmentId) }));
  }

  function confirmRemove(ids: string[], onRemoved?: () => void): void {
    dialog.error({
      title: ids.length === 1
        ? t("contacts.members.removeTitle", { name: organizationStore.getMemberName(ids[0]) })
        : t("contacts.members.removeSelectedTitle", { count: ids.length }),
      showIcon: false,
      content: t("contacts.members.removeHint"),
      positiveText: t("common.remove"),
      negativeText: t("common.cancel"),
      onPositiveClick: async () => {
        await organizationStore.removeMembers(ids);
        message.success(t("contacts.members.removed"));
        onRemoved?.();
      },
    });
  }

  return { changeStatus, changeDepartment, confirmRemove };
}
