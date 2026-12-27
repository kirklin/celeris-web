import type { ChatMessage, Conversation, Draft, PermissionMode, Rating } from "./types";
import { createLocalId } from "~/shared/createLocalId";
import { createDemoConversations } from "./demoData";
import { isUnfinished, useReplies } from "./useReplies";
import { useResources } from "./useResources";

export const MODELS = ["auto", "chat-large", "chat-medium", "chat-small"];
export const PERMISSION_MODES: PermissionMode[] = ["ask", "auto", "readonly"];

export type ChatView = "chat" | "automations" | "skills" | "library";

/**
 * The state of the assistant page, shared by its parts. Everything stays in the browser, there is no real service behind it.
 * AI 助手页面的状态，由各部分共用。所有数据都在浏览器中，没有接入真实服务。
 */
export const [provideChat, useInjectedChat] = createInjectionState(() => {
  const { t, locale } = useI18n();
  const resources = useResources();

  const conversations = ref<Conversation[]>(createDemoConversations(t, locale.value));
  const view = ref<ChatView>("chat");
  const selectedId = ref<string>();
  const conversation = computed(() => conversations.value.find(({ id }) => id === selectedId.value));

  const model = ref(MODELS[0]);
  const permissionMode = ref<PermissionMode>("ask");
  const draft = ref<Draft>(createDraft());

  const { reply, stop } = useReplies((action) => {
    const isPossible = permissionMode.value !== "readonly" && resources.getPlugin(action?.pluginId)?.isEnabled;
    return action && isPossible ? { ...action, status: permissionMode.value === "auto" ? "done" : "pending" } : undefined;
  });
  const isReplying = computed(() => isUnfinished(conversation.value?.messages.at(-1)));

  // A new task goes where the draft says, one that has started is moved right away
  // 新任务使用草稿中选择的项目，已开始的任务则直接移动
  const projectId = computed({
    get: () => conversation.value ? conversation.value.projectId : draft.value.projectId,
    set: (id) => {
      if (conversation.value) {
        changeConversation(conversation.value.id, { projectId: id });
      } else {
        draft.value.projectId = id;
      }
    },
  });

  function createDraft(): Draft {
    return { text: "", attachments: [] };
  }

  function openConversation(id: string): void {
    view.value = "chat";
    selectedId.value = id;
  }

  // The conversation is only added to the history with its first message
  // 发送第一条消息后，会话才会出现在历史记录中
  function startConversation(changes: Partial<Draft> = {}): void {
    view.value = "chat";
    selectedId.value = undefined;
    draft.value = { ...createDraft(), ...changes };
  }

  function send({ text, skillId, projectId, attachments }: Draft): void {
    let target = conversation.value;
    if (!target) {
      conversations.value.unshift({ id: createLocalId(), title: (text || attachments[0].name).slice(0, 40), isPinned: false, projectId, messages: [] });
      target = conversations.value[0];
      selectedId.value = target.id;
    }
    target.messages.push({ id: createLocalId(), isMine: true, text, skillId, attachments, date: Date.now() });
    draft.value = createDraft();
    reply(target);
  }

  /**
   * Throw the last answer away and ask again
   * 丢弃最后一个回答并重新提问
   */
  function regenerate(): void {
    conversation.value?.messages.pop();
    reply(conversation.value!);
  }

  // Rating the same way again takes the rating back
  // 再次点击相同的评价则取消
  function rate(message: ChatMessage, rating: Rating): void {
    message.rating = message.rating === rating ? undefined : rating;
  }

  function decideAction(message: ChatMessage, isAllowed: boolean): void {
    message.action!.status = isAllowed ? "done" : "rejected";
  }

  function changeConversation(id: string, changes: Partial<Pick<Conversation, "title" | "isPinned" | "projectId">>): void {
    Object.assign(conversations.value.find(item => item.id === id)!, changes);
  }

  function deleteConversation(id: string): void {
    stop(id);
    conversations.value = conversations.value.filter(item => item.id !== id);
    if (id === selectedId.value) {
      startConversation();
    }
  }

  // Its tasks stay, they are just in no project any more
  // 项目中的任务会保留，只是不再属于任何项目
  function deleteProject(id: string): void {
    resources.projects.value = resources.projects.value.filter(project => project.id !== id);
    [...conversations.value, draft.value].filter(item => item.projectId === id).forEach((item) => {
      item.projectId = undefined;
    });
  }

  function deleteSkill(id: string): void {
    resources.deleteSkill(id);
    if (draft.value.skillId === id) {
      draft.value.skillId = undefined;
    }
  }

  return {
    ...resources,
    conversations,
    conversation,
    view,
    model,
    permissionMode,
    projectId,
    draft,
    isReplying,
    openConversation,
    startConversation,
    send,
    stop: () => conversation.value && stop(conversation.value.id),
    regenerate,
    rate,
    decideAction,
    changeConversation,
    deleteConversation,
    deleteProject,
    deleteSkill,
  };
});

export function useChat() {
  const chat = useInjectedChat();
  if (!chat) {
    throw new Error("useChat() only works below ChatPage. useChat() 只能在 ChatPage 的子组件中使用");
  }
  return chat;
}
