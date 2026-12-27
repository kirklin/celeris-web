import type { Conversation } from "../types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { effectScope } from "vue";
import { isUnfinished, useReplies } from "../useReplies";

vi.mock("vue-i18n", () => ({ useI18n: () => ({ t: (key: string) => key, locale: { value: "en" } }) }));

const QUESTION = "chat.topics.summary";

function createConversation(text = QUESTION): Conversation {
  return { id: "1", title: text, isPinned: false, messages: [{ id: "1", isMine: true, text, date: 0 }] };
}

describe("useReplies", () => {
  const scope = effectScope();
  const { reply, stop } = scope.run(() => useReplies(action => action && { ...action, status: "pending" }))!;

  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("thinks, writes bit by bit and offers to do something at the end", async () => {
    const conversation = createConversation();
    const done = reply(conversation);
    const answer = conversation.messages[1];
    expect(answer).toMatchObject({ isMine: false, text: "", status: "waiting" });

    await vi.advanceTimersByTimeAsync(600);
    expect(answer.status).toBe("thinking");
    await vi.advanceTimersByTimeAsync(3000);
    expect(answer.status).toBe("writing");
    expect(answer.thinking?.steps).toHaveLength(3);
    expect(answer.text).not.toBe("");
    expect(answer.action).toBeUndefined();
    const { length } = answer.text;
    expect(isUnfinished(answer)).toBe(true);

    await vi.runAllTimersAsync();
    await done;
    expect(answer.text.length).toBeGreaterThan(length);
    expect(answer.action).toMatchObject({ pluginId: "message", status: "pending" });
    expect(isUnfinished(answer)).toBe(false);
  });

  it("keeps what is written when it is stopped, without an action", async () => {
    const conversation = createConversation();
    const done = reply(conversation);
    await vi.advanceTimersByTimeAsync(3600);
    stop(conversation.id);
    await done;
    const answer = conversation.messages[1];
    const { text } = answer;
    await vi.runAllTimersAsync();
    expect(answer).toMatchObject({ status: "stopped", text });
    expect(text).not.toBe("");
    expect(answer.action).toBeUndefined();
    expect(isUnfinished(answer)).toBe(false);
  });

  it("answers other questions with a fixed text", async () => {
    const conversation = createConversation("What's new?");
    const done = reply(conversation);
    await vi.runAllTimersAsync();
    await done;
    expect(conversation.messages[1]).toMatchObject({ text: "chat.demoReply", action: undefined });
  });

  it("stops when the page is gone", async () => {
    const conversation = createConversation();
    const done = reply(conversation);
    scope.stop();
    await done;
    expect(conversation.messages[1].status).toBe("stopped");
  });
});
