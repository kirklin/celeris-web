import { describe, expect, it } from "vitest";
import { hideUnfinishedTable, parseMarkdown } from "../parseMarkdown";

describe("parseMarkdown", () => {
  it("takes the code blocks out of the text around them", () => {
    expect(parseMarkdown("Before\n\n```ts\nconst a = 1;\n```\n\nAfter")).toEqual([
      { type: "html", html: "<p>Before</p>\n" },
      { type: "code", language: "ts", code: "const a = 1;" },
      { type: "html", html: "<p>After</p>\n" },
    ]);
  });

  it("shows a code block that is still being written", () => {
    expect(parseMarkdown("```\nconst a")).toEqual([{ type: "code", language: "", code: "const a" }]);
  });

  it("keeps raw HTML as text and drops links that run scripts", () => {
    const [block] = parseMarkdown("<img src=x onerror=alert(1)> [link](javascript:alert(1))");
    expect(block).toMatchObject({ type: "html" });
    expect(JSON.stringify(block)).not.toMatch(/<img|<a /);
  });

  it("opens links in a new tab", () => {
    expect(JSON.stringify(parseMarkdown("https://docs.example.test"))).toContain("target=\\\"_blank\\\" rel=\\\"noopener noreferrer\\\"");
  });
});

describe("hideUnfinishedTable", () => {
  it.each(["| Task", "| Task | Due |\n", "| Task | Due |\n| --", "| Task | Due |\n| --- | --- |\n"])("waits for the first row: %j", (table) => {
    expect(hideUnfinishedTable(`To do\n\n${table}`)).toBe("To do\n");
  });

  it("shows the table from its first row on", () => {
    const text = "| Task | Due |\n| --- | --- |\n| Fix";
    expect(hideUnfinishedTable(text)).toBe(text);
  });

  it("leaves text without a table alone", () => {
    expect(hideUnfinishedTable("To do\n")).toBe("To do\n");
    expect(hideUnfinishedTable("")).toBe("");
  });
});
