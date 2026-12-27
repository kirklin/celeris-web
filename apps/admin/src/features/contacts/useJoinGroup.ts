import type { Group } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";

/**
 * Let the user become a member of a public group
 * 让用户加入公开群组
 */
export function useJoinGroup() {
  const { t } = useI18n();
  const message = useMessage();
  const organizationStore = useOrganizationStore();
  const isJoining = ref(false);

  async function join(group: Group) {
    isJoining.value = true;
    try {
      await organizationStore.saveGroup({ ...group, memberIds: [...group.memberIds, organizationStore.currentMember!.id] });
      message.success(t("contacts.groups.joined"));
    } finally {
      isJoining.value = false;
    }
  }

  return { isJoining, join };
}
