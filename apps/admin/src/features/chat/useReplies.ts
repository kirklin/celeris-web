import type { ChatMessage, Conversation } from "./types";
import { createLocalId } from "~/shared/createLocalId";
import { findDemoAnswer, getThinkingSteps } from "./demoData";

// The pace of the demo, in milliseconds
// 演示环境的回复节奏，单位为毫秒
const WAITING_TIME = 500;
const THINKING_STEP_TIME = 800;
const TIME_PER_CHARACTER = 12;

/**
 * Answers a question the way a model does: think, write word by word, then offer to do something about it
 * 以与真实模型一致的方式回答问题：先思考，再逐字输出，最后提出可以执行的操作
 * @param prepareAction Decides whether the assistant may do something, and whether it has to ask first
 *                      判断助手是否可以执行操作，以及是否需要先询问
 */
export function useReplies(prepareAction: (action: ChatMessage["action"]) => ChatMessage["action"]) {
  const { t, locale } = useI18n();

  // What stops an answer that is still being written, by conversation
  // 用于停止正在生成的回答，按会话保存
  const controllers = new Map<string, AbortController>();

  async function reply({ id, messages }: Conversation): Promise<void> {
    const answer = findDemoAnswer(messages.at(-1)!.text, t, locale.value);
    messages.push({ id: createLocalId(), isMine: false, text: "", date: Date.now(), status: "waiting" });
    // Read back from the list, so that later changes are noticed
    // 从列表中重新读取，这样后续修改才能触发更新
    const message = messages.at(-1)!;

    const controller = new AbortController();
    const { signal } = controller;
    controllers.set(id, controller);
    try {
      await wait(WAITING_TIME, signal);
      await think(message, signal);
      message.status = "writing";
      const start = Date.now();
      while (message.text.length < answer.text.length) {
        await wait(40, signal);
        message.text = answer.text.slice(0, Math.ceil((Date.now() - start) / TIME_PER_CHARACTER));
      }
      message.status = undefined;
      message.action = prepareAction(answer.action);
    } catch (error) {
      if (!signal.aborted) {
        throw error;
      }
      message.status = "stopped";
    } finally {
      controllers.delete(id);
    }
  }

  async function think(message: ChatMessage, signal: AbortSignal): Promise<void> {
    const start = Date.now();
    message.status = "thinking";
    message.thinking = { steps: [], duration: 0 };
    for (const step of getThinkingSteps(t)) {
      message.thinking.steps.push(step);
      await wait(THINKING_STEP_TIME, signal);
      message.thinking.duration = Date.now() - start;
    }
  }

  function stop(id: string): void {
    controllers.get(id)?.abort();
  }

  onScopeDispose(() => controllers.forEach(controller => controller.abort()));

  return { reply, stop };
}

/**
 * Whether the assistant is still busy with a message
 * 助手是否仍在处理该消息
 */
export function isUnfinished(message?: ChatMessage): boolean {
  return Boolean(message?.status) && message?.status !== "stopped";
}

function wait(time: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const timer = setTimeout(resolve, time);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    }, { once: true });
  });
}
