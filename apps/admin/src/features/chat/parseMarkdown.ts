import MarkdownIt from "markdown-it";

export type MarkdownBlock = { type: "html"; html: string } | { type: "code"; language: string; code: string };

// Raw HTML stays text, so an answer can't bring its own scripts along
// 不解析原始 HTML，避免回答中夹带脚本
const markdown = new MarkdownIt({ html: false, linkify: true, breaks: true });

markdown.renderer.rules.link_open = (tokens, index, options, _env, self) => {
  tokens[index].attrSet("target", "_blank");
  tokens[index].attrSet("rel", "noopener noreferrer");
  return self.renderToken(tokens, index, options);
};
// Wide tables scroll on their own
// 较宽的表格可以单独横向滚动
markdown.renderer.rules.table_open = () => "<div class=\"table-wrapper\"><table>";
markdown.renderer.rules.table_close = () => "</table></div>";

/**
 * Split an answer into its code blocks and everything in between. Code gets a component of its own with a copy button.
 * 将回答拆分为代码块和其余内容，代码块由单独的组件显示，并提供复制按钮。
 */
export function parseMarkdown(text: string): MarkdownBlock[] {
  const env = {};
  const tokens = markdown.parse(text, env);
  const blocks: MarkdownBlock[] = [];
  let start = 0;

  function addHtml(end: number) {
    if (end > start) {
      blocks.push({ type: "html", html: markdown.renderer.render(tokens.slice(start, end), markdown.options, env) });
    }
    start = end + 1;
  }

  tokens.forEach(({ type, level, info, content }, index) => {
    if (type === "fence" && level === 0) {
      addHtml(index);
      blocks.push({ type: "code", language: info.trim().split(/\s+/)[0], code: content.trimEnd() });
    }
  });
  addHtml(tokens.length);
  return blocks;
}

/**
 * Leave out a table that has no rows yet. While an answer is being written it would show up as plain text for a moment.
 * 隐藏还没有内容行的表格。回答生成过程中，这样的表格会短暂显示为纯文本。
 */
export function hideUnfinishedTable(text: string): string {
  const lines = text.trimEnd().split("\n");
  const start = lines.findLastIndex(line => !line.startsWith("|")) + 1;
  const count = lines.length - start;
  return count === 1 || count === 2 ? lines.slice(0, start).join("\n") : text;
}
