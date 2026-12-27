import type { MessageTree } from "@celeris/vue";
import { deepMerge } from "@celeris/core/utils";

// Every feature keeps its own texts, one file per language
// 每个功能各自存放文字，每种语言一个文件
const modules = import.meta.glob<MessageTree>([
  "./*.json",
  "../../shared/locales/*.json",
  "../../features/*/locales/*.json",
], { eager: true, import: "default" });

/**
 * Put the texts of all features together, by language
 * 按语言合并所有功能的文字
 */
export function collectMessages(): Record<string, MessageTree> {
  const messages: Record<string, MessageTree> = {};
  for (const [path, texts] of Object.entries(modules)) {
    const locale = path.match(/([^/]+)\.json$/)![1];
    messages[locale] = deepMerge(messages[locale] ?? {}, texts);
  }
  return messages;
}
