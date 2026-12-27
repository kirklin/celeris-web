import type { ApprovalRequest, Conversation, Group, WorkplaceOverview } from "@celeris/api/model";
import type { Localized } from "../utils/localize";
import { describe, expect, it } from "vitest";
import { fakeApprovalForms } from "../data/approval/forms";
import { createFakeApprovalRequests } from "../data/approval/requests";
import { fakeUserList } from "../data/auth/fakeUserList";
import { createFakeConversations } from "../data/message/conversations";
import { fakeDepartments } from "../data/organization/departments";
import { fakeGroups } from "../data/organization/groups";
import { fakeMembers } from "../data/organization/members";
import { createFakeWorkplace } from "../data/workplace/overview";
import { localize } from "../utils/localize";

const memberIds = fakeMembers.map(({ id }) => id);
const localizeForFirst = <T>(data: Localized<T>) => localize<T>(data, { id: "1", fullName: "Kirk Lin", locale: "en" });

const groups = localizeForFirst<Group[]>(fakeGroups);
const requests = localizeForFirst<ApprovalRequest[]>(createFakeApprovalRequests());
const conversations = localizeForFirst<Conversation[]>(createFakeConversations());

// What is named in one place has to exist in another, the app looks it up by ID
// 数据之间通过 id 关联，被引用的内容必须存在
describe("demo data", () => {
  it("has a member for every account", () => {
    expect(memberIds).toEqual(expect.arrayContaining(fakeUserList.map(({ id }) => id)));
    expect(new Set(memberIds).size).toBe(memberIds.length);
  });

  it("only names departments and managers that exist", () => {
    const departmentIds = fakeDepartments.map(({ id }) => id);
    expect(fakeMembers.filter(({ departmentId }) => !departmentIds.includes(departmentId))).toEqual([]);
    expect(fakeMembers.filter(({ managerId }) => managerId && !memberIds.includes(managerId as string))).toEqual([]);
    expect(fakeDepartments.filter(({ parentId }) => parentId && !departmentIds.includes(parentId))).toEqual([]);
  });

  it("only names members that exist", () => {
    const named = [
      ...groups.flatMap(({ ownerId, memberIds }) => [ownerId, ...memberIds]),
      ...fakeApprovalForms.flatMap(({ approverIds }) => approverIds as string[]),
      ...requests.flatMap(({ applicantId, steps }) => [applicantId, ...steps.map(({ memberId }) => memberId)]),
      // A bot is no member, it speaks in the name of its conversation
      // 机器人不是成员，以会话的名称发送消息
      ...conversations.filter(({ type }) => type !== "bot").flatMap(({ messages }) => messages.flatMap(({ senderId, readByIds = [], reactions = [] }) =>
        [...(senderId ? [senderId] : []), ...readByIds, ...reactions.flatMap(({ memberIds }) => memberIds)])),
      ...localizeForFirst<WorkplaceOverview>(createFakeWorkplace()).events.flatMap(({ memberIds }) => memberIds),
    ];
    expect([...new Set(named)].filter(id => !memberIds.includes(id))).toEqual([]);
  });

  it("only sends requests with a form that exists", () => {
    const formIds = fakeApprovalForms.map(({ id }) => id);
    expect(requests.filter(({ formId }) => !formIds.includes(formId))).toEqual([]);
  });

  it("only shows requests that exist in the messages", () => {
    const requestIds = requests.map(({ id }) => id);
    const shownIds = conversations.flatMap(({ messages }) => messages.flatMap(({ content }) => content.type === "approval" ? [content.requestId] : []));
    expect(shownIds.length).toBeGreaterThan(0);
    expect(shownIds.filter(id => !requestIds.includes(id))).toEqual([]);
  });

  it("writes messages from the oldest to the latest", () => {
    for (const { messages } of conversations) {
      const times = messages.map(({ sentAt }) => sentAt);
      expect(times).toEqual(times.toSorted((a, b) => a - b));
    }
  });
});
