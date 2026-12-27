import { useMessageStore } from "~/stores/message";

/**
 * Go from a person or a group to the conversation with them
 * 从成员或群组跳转到对应的会话
 */
export function useOpenConversation() {
  const router = useRouter();
  const messageStore = useMessageStore();

  async function openMemberConversation(memberId: string): Promise<void> {
    await router.push({ name: "Message" });
    messageStore.openMember(memberId);
  }

  async function openGroupConversation(groupId: string): Promise<void> {
    await router.push({ name: "Message" });
    messageStore.openGroup(groupId);
  }

  return { openMemberConversation, openGroupConversation };
}
