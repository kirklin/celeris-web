import type { Conversation, Message } from "@celeris/api/model";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";

interface Draft {
  text: string;
  replyToId?: string;
}

/**
 * What the parts of the message page share: names, drafts, and the message in focus
 * 消息页面各部分共用的状态：名称、草稿以及当前定位的消息
 */
export const [provideMessageView, useInjectedMessageView] = createInjectionState(() => {
  const { t } = useI18n();
  const messageStore = useMessageStore();
  const organizationStore = useOrganizationStore();

  const current = computed(() => messageStore.current);
  const members = computed(() => current.value ? getMembers(current.value) : []);

  // The answers to each message, from the first to the latest
  // 每条消息收到的回复，按时间先后排列
  const replyIds = computed(() => {
    const ids: Record<string, string[]> = {};
    for (const { id, replyToId, isRecalled } of current.value?.messages ?? []) {
      if (replyToId && !isRecalled) {
        (ids[replyToId] ??= []).push(id);
      }
    }
    return ids;
  });

  function getGroup({ groupId }: Conversation) {
    return organizationStore.groups.find(({ id }) => id === groupId);
  }

  function getMembers(conversation: Conversation) {
    const ids = getGroup(conversation)?.memberIds ?? conversation.memberIds;
    return ids.flatMap(id => organizationStore.getMember(id) ?? []);
  }

  // Members and groups can be renamed on other pages
  // 成员和群组可能在其他页面被重命名
  function getName(conversation: Conversation): string {
    const member = conversation.type === "direct" ? organizationStore.getMember(conversation.memberIds[0]) : undefined;
    return getGroup(conversation)?.name ?? member?.name ?? conversation.name;
  }

  function getSenderName({ isMine, senderId }: Message, conversation = current.value): string {
    if (isMine) {
      return organizationStore.currentMember?.name ?? t("message.me");
    }
    return conversation?.type === "bot" ? conversation.name : organizationStore.getMemberName(senderId);
  }

  /**
   * A message in one line, for the list, for quotes and for search
   * 用一行文字概括消息，用于会话列表、引用和搜索结果
   */
  function getSummary({ content, isRecalled, isMine }: Message): string {
    if (isRecalled) {
      return t(isMine ? "message.recalledByMe" : "message.recalled");
    }
    switch (content.type) {
      case "image": { return t("message.imageSummary");
      }
      case "file": { return t("message.fileSummary", { name: content.name });
      }
      case "approval": { return t("message.approvalSummary");
      }
      default: { return content.text;
      }
    }
  }

  const drafts = ref<Record<string, Draft>>({});

  function setDraft(conversationId: string, changes: Partial<Draft>): void {
    drafts.value[conversationId] = { ...drafts.value[conversationId] ?? { text: "" }, ...changes };
  }

  // Where to go in the conversation, and which message to light up there
  // 需要定位并高亮的消息
  const highlightedId = ref<string>();
  const { start: scheduleFade } = useTimeoutFn(() => {
    highlightedId.value = undefined;
  }, 1600, { immediate: false });

  function jumpTo(messageId: string): void {
    document.getElementById(getElementId(messageId))?.scrollIntoView({ block: "center" });
    highlightedId.value = messageId;
    scheduleFade();
  }

  function getElementId(messageId: string): string {
    return `message-${messageId}`;
  }

  // Who is writing, by conversation
  // 各会话中正在输入的成员
  const typingMembers = ref<Record<string, string | undefined>>({});

  return { current, members, replyIds, getGroup, getMembers, getName, getSenderName, getSummary, drafts, setDraft, highlightedId, jumpTo, getElementId, typingMembers };
});

export function useMessageView() {
  return useInjectedMessageView()!;
}
