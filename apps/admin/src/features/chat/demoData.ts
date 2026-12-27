import type { Attachment, Automation, ChatMessage, Conversation, Plugin, Project, Skill } from "./types";
import { createLocalId } from "~/shared/createLocalId";

type Translate = (key: string) => string;

const DAY = 24 * 60 * 60 * 1000;

/**
 * The skills everyone has. Their names are in the locales, under `chat.skills`.
 * 所有人都可以使用的技能，名称写在语言文件的 `chat.skills` 中。
 */
export const BUILT_IN_SKILLS: Pick<Skill, "id" | "icon" | "color">[] = [
  { id: "plan", icon: "icon-[ca--approval]", color: "celerisBlue" },
  { id: "writing", icon: "icon-[ca--edit]", color: "orangered" },
  { id: "summary", icon: "icon-[ca--file]", color: "green" },
  { id: "analysis", icon: "icon-[ca--dashboard]", color: "purple" },
  { id: "code", icon: "icon-[ca--code]", color: "magenta" },
  { id: "translate", icon: "icon-[ca--language]", color: "celerisBlue" },
];

/**
 * The parts of this app the assistant can work in. Their names are in the locales, under `chat.plugins`.
 * 助手可以操作的应用，名称写在语言文件的 `chat.plugins` 中。
 */
export const PLUGINS: (Pick<Plugin, "id" | "icon" | "color"> & { isEnabledAtFirst: boolean })[] = [
  { id: "message", icon: "icon-[ca--chat]", color: "celerisBlue", isEnabledAtFirst: true },
  { id: "calendar", icon: "icon-[ca--calendar]", color: "orangered", isEnabledAtFirst: true },
  { id: "approval", icon: "icon-[ca--approval]", color: "green", isEnabledAtFirst: false },
  { id: "contacts", icon: "icon-[ca--contacts]", color: "purple", isEnabledAtFirst: false },
];

/**
 * The questions the demo knows. Their texts are in the locales, the answers in `demo/`.
 * 演示环境可以回答的问题。问题写在语言文件中，回答写在 `demo/` 中。
 */
const TOPICS: { topic: string; skillId?: string; actionPluginId?: string }[] = [
  { topic: "summary", skillId: "summary", actionPluginId: "message" },
  { topic: "analysis", skillId: "analysis" },
  { topic: "launch", skillId: "plan", actionPluginId: "calendar" },
  { topic: "writing", skillId: "writing" },
  { topic: "code", skillId: "code" },
  { topic: "priority" },
  { topic: "colors" },
];

/**
 * What the home page offers
 * 首页推荐的任务
 */
export const SUGGESTIONS = ["summary", "launch", "analysis", "writing"].map(topic => ({ topic, skillId: TOPICS.find(item => item.topic === topic)!.skillId }));

// Markdown is easier to write in files of its own than in JSON
// Markdown 写在单独的文件中，比写在 JSON 中更方便
const answers = import.meta.glob<string>("./demo/*/*.md", { eager: true, query: "?raw", import: "default" });

/**
 * The answer to one of the questions of the demo. Replace this with a request once there is a real service.
 * 演示问题对应的回答。接入真实服务后，将其替换为接口请求即可。
 */
export function findDemoAnswer(question: string, t: Translate, locale: string): { text: string; action?: ChatMessage["action"] } {
  const { topic, actionPluginId } = TOPICS.find(item => t(`chat.topics.${item.topic}`) === question) ?? {};
  return {
    text: topic ? answers[`./demo/${locale}/${topic}.md`].trim() : t("chat.demoReply"),
    action: actionPluginId ? { pluginId: actionPluginId, text: t(`chat.actions.${topic}`), status: "pending" } : undefined,
  };
}

export function createDemoLibrary(t: Translate): Attachment[] {
  return [
    { id: "standup", size: 18_400 },
    { id: "metrics", size: 246_000 },
    { id: "roadmap", size: 1_320_000 },
  ].map(file => ({ ...file, kind: "file", name: t(`chat.library.${file.id}`) }));
}

export function createDemoProjects(t: Translate): Project[] {
  return [{ id: "release", name: t("chat.demoProject") }];
}

export function createDemoAutomations(t: Translate): Automation[] {
  return [
    { id: "summary", prompt: t("chat.topics.summary"), skillId: "summary", frequency: "workdays", time: "10:00", isEnabled: true },
    { id: "analysis", prompt: t("chat.topics.analysis"), skillId: "analysis", frequency: "weekly", time: "09:00", isEnabled: false },
  ];
}

export function createDemoConversations(t: Translate, locale: string): Conversation[] {
  return [
    { topic: "summary", age: 0, isPinned: true },
    { topic: "launch", age: 1, projectId: "release" },
    { topic: "priority", age: 2, projectId: "release" },
    { topic: "analysis", age: 3 },
    { topic: "colors", age: 6 },
  ].map(({ topic, age, isPinned = false, projectId }) => {
    const { skillId } = TOPICS.find(item => item.topic === topic)!;
    const title = t(`chat.topics.${topic}`);
    const date = Date.now() - age * DAY - 20 * 60 * 1000;
    const { text, action } = findDemoAnswer(title, t, locale);
    return {
      id: createLocalId(),
      title,
      isPinned,
      projectId,
      messages: [
        { id: createLocalId(), isMine: true, text: title, date, skillId, attachments: topic === "summary" ? createDemoLibrary(t).slice(0, 1) : undefined },
        {
          id: createLocalId(),
          isMine: false,
          text,
          date: date + 4000,
          thinking: { steps: getThinkingSteps(t), duration: 3200 },
          action: action && { ...action, status: "done" },
        },
      ],
    };
  });
}

export function getThinkingSteps(t: Translate): string[] {
  return ["understand", "search", "organize"].map(step => t(`chat.thinkingSteps.${step}`));
}
