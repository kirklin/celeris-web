export interface Trigger {
  type: "skills" | "library";
  // Where the sign stands in the text
  // 触发符号在文本中的位置
  start: number;
  // What was typed after it
  // 触发符号之后输入的内容
  query: string;
}

/**
 * Find out whether the text in front of the cursor asks for a skill (`/`) or for a file (`@`).
 * A slash only counts at the start of a word, because it is common in paths and dates.
 * 判断光标前的文本是否在选择技能（`/`）或资料（`@`）。
 * 斜杠常见于路径和日期，因此只有位于词首时才有效。
 */
export function findTrigger(textBeforeCursor: string): Trigger | undefined {
  const match = textBeforeCursor.match(/(?:^|\s)\/([^\s/]*)$|@([^\s@]*)$/);
  if (!match) {
    return undefined;
  }
  const query = match[1] ?? match[2];
  return { type: match[1] === undefined ? "library" : "skills", start: textBeforeCursor.length - query.length - 1, query };
}
