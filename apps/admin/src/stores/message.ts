import type { Conversation, Message, MessageContent } from "@celeris/api/model";
import { defineStore } from "pinia";
import { api } from "~/shared/api";
import { createLocalId } from "~/shared/createLocalId";
import { useOrganizationStore } from "~/stores/organization";
import { useUserStore } from "~/stores/user";
import { useSharedQuery } from "~/stores/useSharedQuery";

/**
 * Conversations with colleagues. The menu counts what is unread, and other pages open a conversation from here
 * 与同事的会话。菜单会显示未读数量，其他页面也从这里打开会话
 */
export const useMessageStore = defineStore("MESSAGE_STORE", () => {
  const userStore = useUserStore();
  const organizationStore = useOrganizationStore();
  const { data, isPending, update } = useSharedQuery(api.queries.conversations());

  const conversations = computed(() => sortConversations(data.value ?? []));
  const currentId = ref<string>();
  const current = computed(() => conversations.value.find(({ id }) => id === currentId.value));
  // Muted conversations stay quiet here too
  // 免打扰的会话不计入未读总数
  const unreadCount = computed(() => conversations.value.reduce((sum, { isMuted, unreadCount }) => sum + (isMuted ? 0 : unreadCount), 0));

  // Where the unread messages started when the conversation was opened
  // 打开会话时第一条未读消息的位置
  const firstUnreadId = ref<string>();

  // What failed to be sent stays in the conversation, to be sent again
  // 发送失败的消息保留在会话中，可以重新发送
  const sendingIds = ref<string[]>([]);
  const failedIds = ref<string[]>([]);

  function getConversation(id: string): Conversation | undefined {
    return conversations.value.find(conversation => conversation.id === id);
  }

  function change(id: string, changes: Partial<Conversation> | ((conversation: Conversation) => Partial<Conversation>)): void {
    update(all => all.map(conversation => conversation.id === id
      ? { ...conversation, ...(typeof changes === "function" ? changes(conversation) : changes) }
      : conversation));
  }

  function changeMessage(conversationId: string, messageId: string, changes: (message: Message) => Partial<Message>): void {
    change(conversationId, ({ messages }) => ({
      messages: messages.map(message => message.id === messageId ? { ...message, ...changes(message) } : message),
    }));
  }

  /**
   * Show a conversation. Whatever was unread in it counts as read
   * 打开会话，其中的未读消息视为已读
   */
  function open(id?: string): void {
    const conversation = id === undefined ? undefined : getConversation(id);
    firstUnreadId.value = conversation?.unreadCount ? (conversation.messages.at(-conversation.unreadCount) ?? conversation.messages[0])?.id : undefined;
    currentId.value = id;
    if (id) {
      change(id, { unreadCount: 0, isMentioned: false });
    }
  }

  /**
   * Open the conversation with a member, and start one if there is none yet
   * 打开与成员的单聊，没有时新建
   */
  function openMember(memberId: string): void {
    const existing = conversations.value.find(({ type, memberIds }) => type === "direct" && memberIds[0] === memberId);
    if (!existing) {
      add({ id: `member-${memberId}`, type: "direct", name: organizationStore.getMemberName(memberId), memberIds: [memberId] });
    }
    open(existing?.id ?? `member-${memberId}`);
  }

  /**
   * Open the conversation of a group, and start one if there is none yet
   * 打开群组的会话，没有时新建
   */
  function openGroup(groupId: string): void {
    const group = organizationStore.groups.find(({ id }) => id === groupId);
    if (group && !getConversation(groupId)) {
      add({ id: groupId, type: "group", groupId, name: group.name, memberIds: group.memberIds });
    }
    open(groupId);
  }

  function add(conversation: Pick<Conversation, "id" | "type" | "name" | "memberIds" | "groupId">): void {
    update(all => [{ isPinned: false, isMuted: false, isMentioned: false, unreadCount: 0, messages: [], ...conversation }, ...all]);
  }

  function remove(id: string): void {
    update(all => all.filter(conversation => conversation.id !== id));
    if (currentId.value === id) {
      currentId.value = undefined;
    }
  }

  /**
   * Show the message at once and send it in the background
   * 立即显示消息，并在后台发送
   */
  async function send(conversationId: string, content: MessageContent, replyToId?: string): Promise<boolean> {
    const message: Message = { id: createLocalId(), isMine: true, sentAt: Date.now(), content, replyToId, readByIds: [] };
    receive(conversationId, message);
    return deliver(conversationId, message);
  }

  async function resend(conversationId: string, message: Message): Promise<boolean> {
    failedIds.value = failedIds.value.filter(id => id !== message.id);
    return deliver(conversationId, message);
  }

  async function deliver(conversationId: string, message: Message): Promise<boolean> {
    sendingIds.value = [...sendingIds.value, message.id];
    try {
      const { sentAt } = await api.sendMessage({ conversationId, content: message.content, replyToId: message.replyToId });
      changeMessage(conversationId, message.id, () => ({ sentAt }));
      return true;
    } catch {
      failedIds.value = [...failedIds.value, message.id];
      return false;
    } finally {
      sendingIds.value = sendingIds.value.filter(id => id !== message.id);
    }
  }

  function receive(conversationId: string, message: Message): void {
    change(conversationId, ({ messages, unreadCount }) => ({
      messages: [...messages, message],
      unreadCount: message.isMine || currentId.value === conversationId ? 0 : unreadCount + 1,
    }));
  }

  function recall(conversationId: string, messageId: string): void {
    changeMessage(conversationId, messageId, () => ({ isRecalled: true, reactions: undefined }));
  }

  function markAsRead(conversationId: string, memberIds: string[]): void {
    change(conversationId, ({ messages }) => ({
      messages: messages.map(message => message.isMine ? { ...message, readByIds: [...new Set([...message.readByIds ?? [], ...memberIds])] } : message),
    }));
  }

  function react(conversationId: string, messageId: string, emoji: string): void {
    changeMessage(conversationId, messageId, ({ reactions }) => ({ reactions: toggleReaction(reactions, emoji, userStore.userInfo?.id ?? "") }));
  }

  return {
    conversations,
    isPending,
    currentId,
    current,
    unreadCount,
    firstUnreadId,
    sendingIds,
    failedIds,
    change,
    open,
    openMember,
    openGroup,
    remove,
    send,
    resend,
    receive,
    recall,
    markAsRead,
    react,
  };
});

export function getLatestMessage({ messages }: Conversation): Message | undefined {
  return messages.at(-1);
}

/**
 * Pinned conversations first, then the ones with the latest messages
 * 置顶的会话排在最前，其余按最新消息的时间排列
 */
export function sortConversations(conversations: Conversation[]): Conversation[] {
  // One without messages was just started
  // 没有消息的会话是刚刚发起的
  const getTime = (conversation: Conversation) => getLatestMessage(conversation)?.sentAt ?? Number.POSITIVE_INFINITY;
  return conversations.toSorted((a, b) => Number(b.isPinned) - Number(a.isPinned) || (getTime(a) === getTime(b) ? 0 : getTime(b) - getTime(a)));
}

/**
 * Add one's own reaction, or take it back. A reaction nobody has left is removed
 * 添加或取消自己的表情回复，没有人使用的表情会被移除
 */
export function toggleReaction(reactions: Message["reactions"] = [], emoji: string, memberId: string): Message["reactions"] {
  const reaction = reactions.find(item => item.emoji === emoji);
  if (!reaction) {
    return [...reactions, { emoji, memberIds: [memberId] }];
  }
  const memberIds = reaction.memberIds.includes(memberId)
    ? reaction.memberIds.filter(id => id !== memberId)
    : [...reaction.memberIds, memberId];
  return reactions
    .map(item => item.emoji === emoji ? { ...item, memberIds } : item)
    .filter(item => item.memberIds.length);
}
