import type { Message, MessageInput } from "@celeris/api/model";

export default eventHandler(async (event) => {
  const { content, replyToId } = await readBody<MessageInput>(event);
  return createSuccessResponse<Message>({ id: crypto.randomUUID(), isMine: true, sentAt: Date.now(), content, replyToId, readByIds: [] });
});
