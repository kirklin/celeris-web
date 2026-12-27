import type { PresetPrimaryColor } from "@celeris/theme";

/**
 * Something the assistant knows how to do. Chosen in the input box, it tells the assistant how to handle the message.
 * 助手掌握的一项技能。在输入框中选择后，助手会按该技能的设定处理消息。
 */
export interface Skill {
  id: string;
  name: string;
  description: string;
  // What the assistant is told when the skill is used
  // 使用该技能时给助手的设定
  prompt: string;
  icon: string;
  color: PresetPrimaryColor;
  // Built-in skills can't be changed
  // 内置技能不可修改
  isBuiltIn: boolean;
}

/**
 * A part of the app the assistant may work in, such as the calendar
 * 助手可以操作的应用，例如日历
 */
export interface Plugin {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: PresetPrimaryColor;
  isEnabled: boolean;
}

/**
 * How much the assistant may do by itself: ask before it changes something, just do it, or change nothing at all
 * 助手可以自行执行的范围：修改前先询问、直接执行，或不做任何修改
 */
export type PermissionMode = "ask" | "auto" | "readonly";

export interface Project {
  id: string;
  name: string;
}

export interface Attachment {
  id: string;
  kind: "file" | "group";
  name: string;
  // Only files have a size
  // 只有文件有大小
  size?: number;
  // Only for files from this computer, the library has none in the demo
  // 仅本地文件有地址，演示用的资料库文件没有
  url?: string;
}

export type Frequency = "daily" | "workdays" | "weekly";
export const FREQUENCIES: Frequency[] = ["daily", "workdays", "weekly"];

/**
 * A task that starts by itself
 * 定时自动开始的任务
 */
export interface Automation {
  id: string;
  prompt: string;
  skillId?: string;
  frequency: Frequency;
  // Hours and minutes, such as `09:00`
  // 小时和分钟，例如 `09:00`
  time: string;
  isEnabled: boolean;
}

export type Rating = "like" | "dislike";

export interface ChatMessage {
  id: string;
  isMine: boolean;
  text: string;
  date: number;
  skillId?: string;
  attachments?: Attachment[];
  /**
   * What the assistant went through before it answered
   * 助手回答前的思考过程
   */
  thinking?: { steps: string[]; duration: number };
  /**
   * How far the answer is, left out once it is complete
   * 回答的进度，完成后为空
   */
  status?: "waiting" | "thinking" | "writing" | "stopped";
  /**
   * What the assistant wants to do in one of the plugins
   * 助手希望在某个插件中执行的操作
   */
  action?: { pluginId: string; text: string; status: "pending" | "done" | "rejected" };
  rating?: Rating;
}

export interface Conversation {
  id: string;
  title: string;
  isPinned: boolean;
  projectId?: string;
  messages: ChatMessage[];
}

/**
 * What is being written, before it is sent
 * 正在编辑、尚未发送的内容
 */
export interface Draft {
  text: string;
  skillId?: string;
  projectId?: string;
  attachments: Attachment[];
}
