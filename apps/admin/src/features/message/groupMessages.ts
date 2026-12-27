import type { Message } from "@celeris/api/model";
import { getDaysAgo } from "@celeris/core/utils";

export interface MessageItem {
  message: Message;
  /**
   * Whether a new day starts here
   * 是否为当天的第一条消息
   */
  isNewDay: boolean;
  /**
   * Whether the name and the time are shown. Messages sent right after each other share them.
   * 是否显示姓名和时间，连续发送的消息只显示一次
   */
  isGroupStart: boolean;
}

// How long a pause may be within one group
// 同一组消息之间允许的最长间隔
const MAX_PAUSE = 5 * 60 * 1000;

/**
 * Put messages of the same person together, the way they were written
 * 将同一个人连续发送的消息归为一组
 */
export function groupMessages(messages: Message[]): MessageItem[] {
  return messages.map((message, index) => {
    const previous = messages[index - 1];
    const isNewDay = !previous || getDaysAgo(previous.sentAt, message.sentAt) > 0;
    const isContinued = !isNewDay
      && isSpoken(previous) && isSpoken(message)
      && previous.isMine === message.isMine && previous.senderId === message.senderId
      && message.sentAt - previous.sentAt < MAX_PAUSE;
    return { message, isNewDay, isGroupStart: !isContinued };
  });
}

// A note of the system and a recalled message stand on their own
// 系统提示和已撤回的消息单独显示
function isSpoken({ content, isRecalled }: Message): boolean {
  return content.type !== "system" && !isRecalled;
}
