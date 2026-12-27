export interface TextPart {
  type: "text" | "link" | "mention";
  text: string;
}

const LINK = String.raw`https?:\/\/[^\s<>"'，。；！？、（）]+[^\s<>"'，。；！？、（）.,;:!?)]`;

/**
 * Find the links and the mentioned people in a message. Only known names count, so an email address is no mention.
 * 找出消息中的链接和提到的成员。只识别已知的姓名，因此邮箱地址不会被当作提及。
 *
 * @param text The text of the message 消息文本
 * @param names Everyone who can be mentioned 可以被提及的成员姓名
 */
export function parseText(text: string, names: string[]): TextPart[] {
  // Longer names first, "Kirk Lin" must not end up as "Kirk"
  // 较长的姓名优先，避免 “Kirk Lin” 只匹配到 “Kirk”
  const mentions = names.toSorted((a, b) => b.length - a.length).map(name => `@${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
  const pattern = new RegExp([LINK, ...mentions].map(part => `(?:${part})`).join("|"), "g");

  const parts: TextPart[] = [];
  let position = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > position) {
      parts.push({ type: "text", text: text.slice(position, match.index) });
    }
    parts.push({ type: match[0].startsWith("@") ? "mention" : "link", text: match[0] });
    position = match.index + match[0].length;
  }
  if (position < text.length) {
    parts.push({ type: "text", text: text.slice(position) });
  }
  return parts;
}
