import type { Assistant, ChatMessage, Conversation } from "./types";
import { createLocalId } from "~/shared/createLocalId";

type Translate = (key: string) => string;

/**
 * The assistants of the demo. Replace this file with requests once there is a real service.
 * 演示用的助手。接入真实服务后，将本文件替换为接口请求即可。
 */
export function createDemoAssistants(t: Translate): Assistant[] {
  return [
    { id: "general", likes: 1286, dislikes: 66 },
    { id: "product", likes: 15, dislikes: 2 },
    { id: "design", likes: 50, dislikes: 3 },
  ].map(assistant => ({
    ...assistant,
    name: t(`chat.demo.${assistant.id}.name`),
    description: t(`chat.demo.${assistant.id}.description`),
    prompt: t(`chat.demo.${assistant.id}.prompt`),
  }));
}

export function createDemoConversations(t: Translate): Conversation[] {
  return [
    { assistantId: "general", topics: ["weather", "translate"] },
    { assistantId: "general", topics: ["sky"] },
    { assistantId: "product", topics: ["plan"] },
    { assistantId: "design", topics: ["color"] },
  ].map(({ assistantId, topics }, index) => ({
    id: createLocalId(),
    assistantId,
    title: t(`chat.demo.topics.${topics[0]}.question`),
    messages: createMessages(topics, Date.now() - index * 26 * 60 * 60 * 1000, t),
  }));
}

function createMessages(topics: string[], end: number, t: Translate): ChatMessage[] {
  return topics.flatMap((topic, index) => {
    const date = end - (topics.length - index) * 60 * 1000;
    return [
      { id: createLocalId(), isMine: true, text: t(`chat.demo.topics.${topic}.question`), date },
      { id: createLocalId(), isMine: false, text: t(`chat.demo.topics.${topic}.answer`), date: date + 4000 },
    ];
  });
}
