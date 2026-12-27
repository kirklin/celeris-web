import type { Conversation, Message } from "@celeris/api/model";
import { promiseTimeout } from "@vueuse/core";
import { createLocalId } from "~/shared/createLocalId";
import { useMessageStore } from "~/stores/message";
import { useMessageView } from "./useMessageView";

/**
 * Nobody sits at the other end of the demo. So the messages are read after a moment, and whoever was asked replies.
 * A real app receives both from the server.
 * 演示环境中没有真实的对方，因此消息会在片刻后显示已读，被提问的成员会自动回复。
 * 实际应用中，两者都由服务器推送。
 */
export function useDemoReplies() {
  const { tm, rt } = useI18n();
  const messageStore = useMessageStore();
  const { getMembers, typingMembers } = useMessageView();
  let replyCount = 0;

  async function answer(conversation: Conversation, text = ""): Promise<void> {
    const { id, type } = conversation;
    const members = getMembers(conversation).filter(({ status }) => status === "active");
    const replier = type === "direct" ? members[0] : members.find(({ name }) => text.includes(`@${name}`));

    await promiseTimeout(900);
    messageStore.markAsRead(id, members.map(member => member.id));
    if (!replier || type === "bot") {
      return;
    }

    await promiseTimeout(600);
    typingMembers.value[id] = replier.name;
    await promiseTimeout(1800);
    typingMembers.value[id] = undefined;
    const replies = tm("message.demoReplies") as string[];
    const reply: Message = {
      id: createLocalId(),
      senderId: replier.id,
      isMine: false,
      sentAt: Date.now(),
      content: { type: "text", text: rt(replies[replyCount++ % replies.length]) },
    };
    messageStore.receive(id, reply);
  }

  return { answer };
}
