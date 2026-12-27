import type { Conversation } from "./types";
import { formatToDateTime } from "@celeris/core/utils";

/**
 * Write a conversation as Markdown, the way the assistant answers anyway
 * 将会话转换为 Markdown，与助手回答的格式一致
 */
export function formatConversation({ title, messages }: Conversation, names: { me: string; assistant: string }): string {
  const parts = messages.map(({ isMine, text, date }) => `**${isMine ? names.me : names.assistant}** ${formatToDateTime(date)}\n\n${text}`);
  return [`# ${title}`, ...parts].join("\n\n");
}

/**
 * Let the browser save a text as a file
 * 通过浏览器将文本保存为文件
 */
export function downloadText(fileName: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: fileName });
  link.click();
  URL.revokeObjectURL(url);
}
