import type { Conversation } from "@celeris/api/model";
import { createFakeConversations } from "../../data/message/conversations";

export default eventHandler(event => createLocalizedResponse<Conversation[]>(event, createFakeConversations()));
