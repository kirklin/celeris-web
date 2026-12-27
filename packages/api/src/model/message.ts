export type ConversationType = "direct" | "group" | "bot";

export type MessageContent
  = | { type: "text"; text: string }
    | { type: "image"; url: string; name: string }
    | {
      type: "file";
      name: string;
      /**
       * In bytes
       * 单位为字节
       */
      size: number;
      url?: string;
    }
    /**
     * A request for approval, which can be decided right here
     * 审批申请，可以直接在消息中处理
     */
    | { type: "approval"; requestId: string }
    /**
     * A note between the messages, someone joined for example
     * 消息之间的系统提示，例如有人加入
     */
    | { type: "system"; text: string };

export interface Reaction {
  emoji: string;
  memberIds: string[];
}

export interface Message {
  id: string;
  /**
   * The member who sent it. Notes of the system have none
   * 发送消息的成员，系统提示没有发送者
   */
  senderId?: string;
  isMine: boolean;
  /**
   * In milliseconds
   * 发送时间，毫秒时间戳
   */
  sentAt: number;
  content: MessageContent;
  /**
   * The message this one answers
   * 被回复的消息
   */
  replyToId?: string;
  reactions?: Reaction[];
  /**
   * Who has read it, for one's own messages only
   * 已读成员，仅自己发送的消息才有
   */
  readByIds?: string[];
  /**
   * Taken back by whoever sent it
   * 是否已被发送者撤回
   */
  isRecalled?: boolean;
}

export interface Conversation {
  id: string;
  type: ConversationType;
  name: string;
  /**
   * Everyone in it, except for the current user in a direct conversation
   * 会话中的成员，单聊时不包含当前用户
   */
  memberIds: string[];
  groupId?: string;
  announcement?: string;
  isPinned: boolean;
  isMuted: boolean;
  unreadCount: number;
  /**
   * Whether one of the unread messages is meant for the current user
   * 未读消息中是否有人提到当前用户
   */
  isMentioned: boolean;
  messages: Message[];
}

export interface MessageInput {
  conversationId: string;
  content: MessageContent;
  replyToId?: string;
}
