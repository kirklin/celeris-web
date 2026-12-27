import type { Conversation, Message, MessageContent, Reaction } from "@celeris/api/model";
import type { Localized, LocalizedText } from "../../utils/localize";
import { CURRENT_USER_ID, CURRENT_USER_NAME, text } from "../../utils/localize";
import { DAY, HOUR, MINUTE } from "../../utils/time";
import { fakeGroups } from "../organization/groups";

interface MessageDraft {
  /**
   * How long ago it was sent
   * 距发送时已过去的时间
   */
  ago: number;
  /**
   * `me` stands for the current user, none for a note of the system
   * `me` 表示当前用户，系统提示不填写
   */
  from?: string;
  content: Localized<MessageContent>;
  replyTo?: number;
  reactions?: Reaction[];
  readByIds?: string[];
}

const ME = "me";
const say = (zh: string, en: string) => ({ type: "text", text: text(zh, en) } as const);
const note = (zh: string, en: string) => ({ type: "system", text: text(zh, en) } as const);
const file = (name: LocalizedText, size: number) => ({ type: "file", name, size } as const);

/**
 * The conversations of the demo, written anew for every request so that they always end just now
 * 演示用的会话。每次请求时重新生成，因此最新的消息总是刚刚发送的
 */
export function createFakeConversations(): Localized<Conversation>[] {
  return [
    createGroupConversation("launch", {
      isPinned: true,
      unreadCount: 3,
      isMentioned: true,
      announcement: text("发布日期定在本月 30 日，29 日 18:00 后只合并修复。", "We ship on the 30th. After 6 pm on the 29th, only fixes go in."),
      drafts: [
        { ago: 2 * DAY + 5 * HOUR, content: note("陈思远 邀请 林晚 加入群组", "Owen Chen added Vera Lin") },
        { ago: 2 * DAY + 4 * HOUR, from: "30", content: say("大家好，这个群用来跟进新版本的发布，进度和风险都在这里同步。", "Hi all. This group is for the next release, so please share progress and risks here.") },
        { ago: 2 * DAY + 4 * HOUR - 2 * MINUTE, from: "30", content: file(text("新版发布计划.xlsx", "Launch plan.xlsx"), 48_640), reactions: [{ emoji: "👍", memberIds: ["4", "10", "17"] }] },
        { ago: DAY + 3 * HOUR, from: "10", content: say("前端的改动已经合并，剩下两个兼容问题今天处理。", "The frontend work is merged. Two browser issues are left, I’ll fix them today.") },
        { ago: DAY + 2 * HOUR, from: ME, content: say("好的，辛苦了。测试环境更新后告诉我一声。", "Great, thank you. Let me know when the test site is updated."), readByIds: ["30", "4", "6", "10", "14", "17"], reactions: [{ emoji: "👌", memberIds: ["10"] }] },
        { ago: DAY + HOUR, from: "17", content: say("测试环境已更新，地址是 https://staging.example.test", "The test site is updated: https://staging.example.test"), replyTo: 4 },
        { ago: 52 * MINUTE, from: "14", content: say("接口的压测结果出来了，高峰期响应时间在 200 毫秒以内。", "Load test is done. Responses stay under 200 ms at peak."), reactions: [{ emoji: "🎉", memberIds: [CURRENT_USER_ID, "30", "5"] }, { emoji: "👍", memberIds: ["10"] }] },
        { ago: 26 * MINUTE, from: "4", content: say("新的图标和插图都放进设计稿了。", "The new icons and pictures are in the design file.") },
        { ago: 25 * MINUTE, from: "4", content: file(text("界面走查清单.pdf", "Design checklist.pdf"), 1_310_720) },
        { ago: 6 * MINUTE, from: "30", content: say(`@${CURRENT_USER_NAME} 发布说明的初稿写好了，方便的时候看一下。`, `@${CURRENT_USER_NAME} The release notes are ready for a look whenever you have a minute.`) },
      ],
    }),
    {
      id: "approval-bot",
      type: "bot",
      name: text("审批助手", "Approvals"),
      memberIds: [],
      isPinned: false,
      isMuted: false,
      isMentioned: false,
      unreadCount: 1,
      messages: createMessages("approval-bot", [
        { ago: 2 * DAY, from: "approval-bot", content: { type: "approval", requestId: "AP-1039" } },
        { ago: DAY - HOUR, from: "approval-bot", content: { type: "approval", requestId: "AP-1041" } },
        { ago: 2 * HOUR, from: "approval-bot", content: { type: "approval", requestId: "AP-1042" } },
      ]),
    },
    createDirectConversation("30", text("陈思远", "Owen Chen"), {
      unreadCount: 2,
      drafts: [
        { ago: 3 * DAY, from: ME, content: say("下季度的产品规划什么时候可以对一下？", "When can we go through the plan for next quarter?"), readByIds: ["30"] },
        { ago: 3 * DAY - 8 * MINUTE, from: "30", content: say("周三下午可以，我先把草稿发你。", "Wednesday afternoon works. I’ll send you a draft first.") },
        { ago: DAY, from: "30", content: file(text("第一季度产品规划.docx", "Product plan Q1.docx"), 286_720) },
        { ago: DAY - 20 * MINUTE, from: ME, content: say("收到，我今晚看。", "Got it. I’ll read it tonight."), readByIds: ["30"] },
        { ago: 14 * MINUTE, from: "30", content: say("下午的评审改到 14:00，会议室不变。", "The review moved to 2 pm. Same room.") },
        { ago: 13 * MINUTE, from: "30", content: say("另外，客户那边想提前看演示版本，你觉得可以吗？", "Also, a customer would like to see the demo early. Is that okay with you?") },
      ],
    }),
    createGroupConversation("frontend", {
      drafts: [
        { ago: 5 * HOUR, from: "11", content: say("表格组件支持自定义列宽了，大家更新一下依赖。", "Tables can have their own column widths now. Please update.") },
        { ago: 4 * HOUR + 40 * MINUTE, from: "12", content: say("已更新，用起来没问题。", "Updated, works fine."), replyTo: 0 },
        { ago: 3 * HOUR, from: "13", content: say("请问深色模式的颜色在哪里改？", "Where do I change the colors of dark mode?") },
        { ago: 3 * HOUR - 4 * MINUTE, from: "10", content: say("在主题包的 tokens.ts 里，改完跑一下测试，对比度不够会报错。", "In tokens.ts of the theme package. Run the tests afterwards, they fail when the contrast is too low."), reactions: [{ emoji: "❤️", memberIds: ["13"] }] },
      ],
    }),
    createGroupConversation("design-review", {
      isMuted: true,
      unreadCount: 12,
      drafts: [
        { ago: DAY + 6 * HOUR, from: "8", content: say("周四评审的稿子已上传，请提前看。", "The drafts for Thursday are up. Please have a look before we meet.") },
        { ago: 7 * HOUR, from: "9", content: say("首页的插图我换成了更简单的一版。", "I replaced the picture on the home page with a simpler one.") },
        { ago: 6 * HOUR, from: "7", content: say("这版好多了，信息更集中。", "Much better, it’s easier to take in."), replyTo: 1 },
      ],
    }),
    createDirectConversation("4", text("苏晴", "Iris Su"), {
      drafts: [
        { ago: 2 * DAY + 2 * HOUR, from: "4", content: say("我提交了年假申请，麻烦审批一下。", "I asked for a few days off. Could you approve it?") },
        { ago: DAY + 9 * HOUR, from: ME, content: say("好的，工作交接给谁？", "Sure. Who takes over?"), readByIds: ["4"] },
        { ago: DAY + 8 * HOUR, from: "4", content: say("温言，工作都已经交接好了。", "Wendy. She’s up to date on everything.") },
      ],
    }),
    createGroupConversation("everyone", {
      announcement: text("元旦放假时间为 1 月 1 日至 3 日。", "We’re closed from January 1 to 3."),
      drafts: [
        { ago: 6 * DAY, content: note("钟意 修改了群公告", "Zoe Zhong changed the announcement") },
        { ago: 2 * DAY + 8 * HOUR, from: "25", content: say("欢迎新同事丁香和于飞加入！", "Please welcome Dina and Felix!"), reactions: [{ emoji: "🎉", memberIds: [CURRENT_USER_ID, "30", "4", "5", "10", "19", "20", "22"] }, { emoji: "❤️", memberIds: ["8", "28"] }] },
      ],
    }),
    createGroupConversation("feedback", {
      isMuted: true,
      drafts: [
        { ago: 3 * DAY, from: "23", content: say("有客户问能不能按部门导出数据。", "A customer asks whether they can export data by department.") },
        { ago: 3 * DAY - 30 * MINUTE, from: "6", content: say("已经在计划里，下个版本提供。", "It’s planned for the next release."), replyTo: 0 },
      ],
    }),
    createDirectConversation("5", text("周航", "Leo Zhou"), {
      drafts: [
        { ago: 5 * DAY, from: ME, content: say("服务器扩容的方案我看过了，可以开始。", "I read the plan for the new servers. Go ahead."), readByIds: ["5"] },
        { ago: 5 * DAY - 5 * MINUTE, from: "5", content: say("好的，这周内完成。", "Okay, it’ll be done this week.") },
      ],
    }),
  ];
}

interface ConversationDraft extends Partial<Pick<Conversation, "isPinned" | "isMuted" | "isMentioned" | "unreadCount">> {
  announcement?: LocalizedText;
  drafts: MessageDraft[];
}

function createGroupConversation(groupId: string, { drafts, ...state }: ConversationDraft): Localized<Conversation> {
  const { name, memberIds } = fakeGroups.find(({ id }) => id === groupId)!;
  return { ...createDefaults(), ...state, id: groupId, type: "group", name, groupId, memberIds, messages: createMessages(groupId, drafts) };
}

function createDirectConversation(memberId: string, name: LocalizedText, { drafts, ...state }: ConversationDraft): Localized<Conversation> {
  const id = `member-${memberId}`;
  return { ...createDefaults(), ...state, id, type: "direct", name, memberIds: [memberId], messages: createMessages(id, drafts) };
}

function createDefaults() {
  return { isPinned: false, isMuted: false, isMentioned: false, unreadCount: 0 };
}

function createMessages(conversationId: string, drafts: MessageDraft[]): Localized<Message>[] {
  const now = Date.now();
  const getId = (index: number) => `${conversationId}-${index}`;
  return drafts.map(({ ago, from, content, replyTo, reactions, readByIds }, index) => ({
    id: getId(index),
    isMine: from === ME,
    sentAt: now - ago,
    content,
    // Fields without a value are left out, as a real server would
    // 没有值的字段不返回，与真实服务器一致
    ...(from && from !== ME ? { senderId: from } : {}),
    ...(replyTo === undefined ? {} : { replyToId: getId(replyTo) }),
    ...(reactions ? { reactions } : {}),
    ...(readByIds ? { readByIds } : {}),
  }));
}
