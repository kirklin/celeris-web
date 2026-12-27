import type { Conversation } from "./types";
import { formatToDateTime } from "@celeris/core/utils";

/**
 * Write a conversation as plain text
 * 将会话转换为纯文本
 */
export function formatConversation({ title, messages }: Conversation, names: { me: string; assistant: string }): string {
  const lines = messages.map(({ isMine, text, date }) => `${isMine ? names.me : names.assistant}  ${formatToDateTime(date)}\n${text}`);
  return [title, ...lines].join("\n\n");
}

/**
 * Let the browser save a text as a file
 * 通过浏览器将文本保存为文件
 */
export function downloadText(fileName: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: fileName });
  link.click();
  URL.revokeObjectURL(url);
}
