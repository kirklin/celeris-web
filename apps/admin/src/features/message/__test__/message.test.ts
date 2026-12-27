import type { Message } from "@celeris/api/model";
import { describe, expect, it } from "vitest";
import { formatFileSize } from "../formatFileSize";
import { groupMessages } from "../groupMessages";
import { parseText } from "../parseText";

describe("parseText", () => {
  const names = ["Kirk", "Kirk Lin", "陈思远"];

  it("finds links without the punctuation after them", () => {
    expect(parseText("地址是 https://staging.example.test/a?b=1，请查看", names)).toEqual([
      { type: "text", text: "地址是 " },
      { type: "link", text: "https://staging.example.test/a?b=1" },
      { type: "text", text: "，请查看" },
    ]);
    expect(parseText("See https://example.test.", names)[1]).toEqual({ type: "link", text: "https://example.test" });
  });

  it("prefers the longer name", () => {
    expect(parseText("@Kirk Lin @陈思远 hi", names).filter(({ type }) => type === "mention").map(({ text }) => text)).toEqual(["@Kirk Lin", "@陈思远"]);
  });

  it("does not take an email address for a mention", () => {
    expect(parseText("kirk@example.test", names)).toEqual([{ type: "text", text: "kirk@example.test" }]);
  });

  it("reads names literally", () => {
    expect(parseText("@a.b @axb", ["a.b"])).toEqual([{ type: "mention", text: "@a.b" }, { type: "text", text: " @axb" }]);
  });

  it("returns nothing for an empty text", () => {
    expect(parseText("", names)).toEqual([]);
  });
});

describe("groupMessages", () => {
  const noon = new Date(2026, 5, 1, 12).getTime();
  const minute = 60_000;
  const createMessage = (minutes: number, changes: Partial<Message> = {}): Message =>
    ({ id: String(minutes), isMine: false, senderId: "4", sentAt: noon + minutes * minute, content: { type: "text", text: "hi" }, ...changes });
  const starts = (messages: Message[]) => groupMessages(messages).map(({ isGroupStart }) => isGroupStart);

  it("groups what one person writes in a row", () => {
    expect(starts([createMessage(0), createMessage(1), createMessage(2, { senderId: "5" }), createMessage(3, { senderId: undefined, isMine: true })]))
      .toEqual([true, false, true, true]);
  });

  it("starts a new group after a pause and after a note", () => {
    expect(starts([createMessage(0), createMessage(5)])).toEqual([true, true]);
    expect(starts([createMessage(0), createMessage(1, { content: { type: "system", text: "" } }), createMessage(2)])).toEqual([true, true, true]);
    expect(starts([createMessage(0), createMessage(1, { isRecalled: true }), createMessage(2)])).toEqual([true, true, true]);
  });

  it("marks the first message of each day", () => {
    const beforeMidnight = 11 * 60 + 59;
    expect(groupMessages([createMessage(0), createMessage(beforeMidnight), createMessage(beforeMidnight + 2)]).map(({ isNewDay }) => isNewDay))
      .toEqual([true, false, true]);
  });
});

describe("formatFileSize", () => {
  it("uses the largest unit that fits", () => {
    expect([0, 900, 1024, 48 * 1024, 1.3 * 1024 ** 2, 3 * 1024 ** 4].map(formatFileSize)).toEqual(["0 B", "900 B", "1 KB", "48 KB", "1.3 MB", "3072 GB"]);
  });
});
