export interface Assistant {
  id: string;
  name: string;
  // What the assistant is good at
  // 助手擅长的内容
  description: string;
  // What the assistant is told before every conversation
  // 每次会话开始前给助手的设定
  prompt: string;
  likes: number;
  dislikes: number;
  // What the user thinks of the assistant
  // 当前用户对助手的评价
  rating?: "like" | "dislike";
}

export interface ChatMessage {
  id: string;
  isMine: boolean;
  text: string;
  date: number;
}

export interface Conversation {
  id: string;
  assistantId: string;
  // Empty until the first message is sent
  // 发送第一条消息之前为空
  title: string;
  messages: ChatMessage[];
}
