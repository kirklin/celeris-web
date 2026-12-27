import type { Assistant, ChatMessage, Conversation } from "./types";
import { createLocalId } from "~/shared/createLocalId";
import { createDemoAssistants, createDemoConversations } from "./demoData";

// How long the demo waits before it answers
// 演示环境回复前的等待时间
const REPLY_DELAY = 800;

/**
 * The state of the chat page, shared by its columns. Everything stays in the browser, there is no real service behind it.
 * 会话页面的状态，由各栏共用。所有数据都在浏览器中，没有接入真实服务。
 */
export const [provideChat, useInjectedChat] = createInjectionState(() => {
  const { t } = useI18n();

  const assistants = ref<Assistant[]>(createDemoAssistants(t));
  const conversations = ref<Conversation[]>(createDemoConversations(t));

  const selectedAssistantId = ref(assistants.value[0].id);
  const selectedConversationId = ref<string>();

  // 选中助手的所有会话
  // Every conversation with the selected assistant
  const history = computed(() => conversations.value.filter(({ assistantId }) => assistantId === selectedAssistantId.value));

  const assistant = computed(() => assistants.value.find(({ id }) => id === selectedAssistantId.value)!);
  const conversation = computed(() => conversations.value.find(({ id }) => id === selectedConversationId.value));

  // The conversation that is still waiting for an answer
  // 正在等待回复的会话
  const replyingId = ref<string>();
  let replyTimer: ReturnType<typeof setTimeout> | undefined;

  selectAssistant(selectedAssistantId.value);

  function selectAssistant(id: string) {
    selectedAssistantId.value = id;
    selectedConversationId.value = history.value[0]?.id;
  }

  // The conversation is only added to the history with its first message
  // 发送第一条消息后，会话才会出现在历史记录中
  function startConversation() {
    selectedConversationId.value = undefined;
  }

  function sendMessage(text: string) {
    let id = selectedConversationId.value;
    if (!id) {
      id = createLocalId();
      conversations.value.unshift({ id, assistantId: selectedAssistantId.value, title: text.slice(0, 40), messages: [] });
      selectedConversationId.value = id;
    }
    addMessage(id, { isMine: true, text });
    reply(id);
  }

  function reply(id: string) {
    clearTimeout(replyTimer);
    replyingId.value = id;
    replyTimer = setTimeout(() => {
      replyingId.value = undefined;
      addMessage(id, { isMine: false, text: t("chat.demoReply") });
    }, REPLY_DELAY);
  }

  function addMessage(id: string, message: Pick<ChatMessage, "isMine" | "text">) {
    conversations.value.find(item => item.id === id)?.messages.push({ ...message, id: createLocalId(), date: Date.now() });
  }

  function renameConversation(id: string, title: string) {
    conversations.value = conversations.value.map(item => item.id === id ? { ...item, title } : item);
  }

  function deleteConversation(id: string) {
    conversations.value = conversations.value.filter(item => item.id !== id);
    if (id === selectedConversationId.value) {
      selectedConversationId.value = history.value[0]?.id;
    }
  }

  /**
   * Create an assistant, or change the one with the same ID
   * 创建助手，id 已存在时则修改该助手
   */
  function saveAssistant({ id, ...changes }: Pick<Assistant, "name" | "description" | "prompt"> & { id?: string }) {
    if (id) {
      assistants.value = assistants.value.map(item => item.id === id ? { ...item, ...changes } : item);
    } else {
      const newId = createLocalId();
      assistants.value.push({ ...changes, id: newId, likes: 0, dislikes: 0 });
      selectAssistant(newId);
    }
  }

  // Rating the same way again takes the rating back
  // 再次点击相同的评价则取消
  function rateAssistant(rating: "like" | "dislike") {
    const { value } = assistant;
    const previous = value.rating;
    if (previous) {
      value[`${previous}s`]--;
    }
    value.rating = previous === rating ? undefined : rating;
    if (value.rating) {
      value[`${rating}s`]++;
    }
  }

  onScopeDispose(() => clearTimeout(replyTimer));

  return {
    assistants,
    assistant,
    history,
    conversation,
    replyingId,
    selectAssistant,
    selectConversation: (id: string) => selectedConversationId.value = id,
    startConversation,
    sendMessage,
    renameConversation,
    deleteConversation,
    saveAssistant,
    rateAssistant,
  };
});

export function useChat() {
  const chat = useInjectedChat();
  if (!chat) {
    throw new Error("useChat() only works below ChatPage. useChat() 只能在 ChatPage 的子组件中使用");
  }
  return chat;
}
