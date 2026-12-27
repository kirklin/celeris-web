import type { ApprovalRequest, Conversation, Department } from "@celeris/api/model";
import { describe, expect, it, vi } from "vitest";
import { applyDecision } from "../approval";
import { sortConversations, toggleReaction } from "../message";
import { getDepartmentIds } from "../organization";

vi.mock("~/shared/api", () => ({ api: {} }));

describe("applyDecision", () => {
  const request: ApprovalRequest = {
    id: "AP-1",
    formId: "leave",
    applicantId: "4",
    status: "pending",
    createdAt: 0,
    items: [],
    steps: [{ memberId: "1", status: "pending" }, { memberId: "25", status: "waiting" }],
  };
  const approve = { requestId: request.id, isApproved: true, comment: "" };

  it("hands an approved request to the next person", () => {
    const { status, steps } = applyDecision(request, approve, 5);
    expect(status).toBe("pending");
    expect(steps).toEqual([{ memberId: "1", status: "approved", decidedAt: 5, comment: undefined }, { memberId: "25", status: "pending" }]);
  });

  it("is approved with the last step", () => {
    const { status, steps } = applyDecision(applyDecision(request, approve), approve);
    expect(status).toBe("approved");
    expect(steps.map(step => step.status)).toEqual(["approved", "approved"]);
  });

  it("is rejected with any step, and nobody else is asked", () => {
    const { status, steps } = applyDecision(request, { ...approve, isApproved: false, comment: "No" });
    expect(status).toBe("rejected");
    expect(steps.map(step => step.status)).toEqual(["rejected", "waiting"]);
    expect(steps[0].comment).toBe("No");
  });
});

describe("sortConversations", () => {
  const createConversation = (id: string, sentAt?: number, isPinned = false) =>
    ({ id, isPinned, messages: sentAt === undefined ? [] : [{ sentAt }] }) as unknown as Conversation;

  it("puts pinned ones first, then new ones, then the latest", () => {
    const conversations = [createConversation("old", 1), createConversation("new"), createConversation("late", 2), createConversation("pinned", 0, true)];
    expect(sortConversations(conversations).map(({ id }) => id)).toEqual(["pinned", "new", "late", "old"]);
    expect(conversations[0].id).toBe("old");
  });
});

describe("toggleReaction", () => {
  it("adds a reaction, joins one and takes it back", () => {
    const added = toggleReaction(undefined, "👍", "1");
    expect(added).toEqual([{ emoji: "👍", memberIds: ["1"] }]);
    const joined = toggleReaction(added, "👍", "2");
    expect(joined).toEqual([{ emoji: "👍", memberIds: ["1", "2"] }]);
    expect(toggleReaction(joined, "👍", "1")).toEqual([{ emoji: "👍", memberIds: ["2"] }]);
    expect(toggleReaction(added, "👍", "1")).toEqual([]);
  });
});

describe("getDepartmentIds", () => {
  it("includes the departments at every level below", () => {
    const departments = [{ id: "a" }, { id: "b", parentId: "a" }, { id: "c", parentId: "b" }, { id: "d", parentId: "a" }] as Department[];
    expect(getDepartmentIds(departments, "a").toSorted()).toEqual(["a", "b", "c", "d"]);
    expect(getDepartmentIds(departments, "b")).toEqual(["b", "c"]);
  });
});
