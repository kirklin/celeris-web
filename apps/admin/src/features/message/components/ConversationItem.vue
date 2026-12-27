<script setup lang="ts">
import type { Conversation } from "@celeris/api/model";
import type { DropdownOption } from "naive-ui";
import { renderIcon } from "@celeris/vue";
import { getLatestMessage, useMessageStore } from "~/stores/message";
import { useMessageView } from "../useMessageView";
import ConversationAvatar from "./ConversationAvatar.vue";

const { conversation } = defineProps<{
  conversation: Conversation;
}>();

const { t } = useI18n();
const messageStore = useMessageStore();
const { getName, getSenderName, getSummary, drafts, typingMembers } = useMessageView();
const { formatShort } = useFormatTime();

const isCurrent = computed(() => conversation.id === messageStore.currentId);
const latest = computed(() => getLatestMessage(conversation));
// Not while the conversation is open, the draft is in plain sight there
// 会话打开时不显示草稿，输入框中已经能看到
const draft = computed(() => isCurrent.value ? "" : drafts.value[conversation.id]?.text.trim());

const preview = computed(() => {
  if (!latest.value) {
    return "";
  }
  const summary = getSummary(latest.value);
  const needsName = conversation.type === "group" && !latest.value.isMine && latest.value.content.type !== "system" && !latest.value.isRecalled;
  return needsName ? `${getSenderName(latest.value, conversation)}: ${summary}` : summary;
});

const menuPosition = ref<{ x: number; y: number }>();
const options = computed<DropdownOption[]>(() => [
  { key: "pin", label: t(conversation.isPinned ? "message.unpin" : "message.pin"), icon: renderIcon("icon-[ca--pin]") },
  { key: "mute", label: t(conversation.isMuted ? "message.unmute" : "message.mute"), icon: renderIcon(conversation.isMuted ? "icon-[ca--bell]" : "icon-[ca--bell-off]") },
  ...(conversation.unreadCount
    ? [{ key: "read", label: t("message.markAsRead"), icon: renderIcon("icon-[ca--check]") }]
    : [{ key: "unread", label: t("message.markAsUnread"), icon: renderIcon("icon-[ca--mail]") }]),
  { key: "remove", label: t("message.removeConversation"), icon: renderIcon("icon-[ca--close]") },
]);

const actions: Record<string, () => void> = {
  pin: () => messageStore.change(conversation.id, { isPinned: !conversation.isPinned }),
  mute: () => messageStore.change(conversation.id, { isMuted: !conversation.isMuted }),
  read: () => messageStore.change(conversation.id, { unreadCount: 0, isMentioned: false }),
  unread: () => messageStore.change(conversation.id, { unreadCount: 1 }),
  remove: () => messageStore.remove(conversation.id),
};

function openMenu({ clientX, clientY }: MouseEvent) {
  menuPosition.value = { x: clientX, y: clientY };
}

function handleSelect(key: string) {
  menuPosition.value = undefined;
  actions[key]();
}
</script>

<template>
  <button
    type="button"
    class="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors"
    :class="isCurrent ? 'bg-primary-soft' : 'hover:bg-hover'"
    :aria-current="isCurrent"
    @click="messageStore.open(conversation.id)"
    @contextmenu.prevent="openMenu"
  >
    <span class="relative shrink-0">
      <ConversationAvatar :conversation="conversation" />
      <!-- A muted conversation only shows a dot. 免打扰的会话只显示圆点 -->
      <span v-if="conversation.unreadCount && conversation.isMuted" class="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-error ring-2 ring-panel" />
      <span v-else-if="conversation.unreadCount" class="absolute -top-1 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[11px]/4 text-white tabular-nums">
        {{ conversation.unreadCount > 99 ? "99+" : conversation.unreadCount }}
      </span>
    </span>
    <span class="min-w-0 flex-1">
      <span class="flex items-center gap-1.5">
        <span class="truncate">{{ getName(conversation) }}</span>
        <CAIcon v-if="conversation.isPinned" icon="icon-[ca--pin-filled]" class="text-xs! text-subtle-foreground" />
        <span v-if="latest" class="ml-auto shrink-0 pl-1 text-xs text-subtle-foreground tabular-nums">{{ formatShort(latest.sentAt) }}</span>
      </span>
      <span class="flex items-center gap-1 text-sm text-muted-foreground">
        <span v-if="typingMembers[conversation.id]" class="truncate text-link">{{ t("message.typing") }}</span>
        <template v-else>
          <span v-if="draft" class="shrink-0 text-error">{{ t("message.draft") }}</span>
          <span v-else-if="conversation.isMentioned" class="shrink-0 text-error">{{ t("message.mentioned") }}</span>
          <span class="truncate">{{ draft || preview }}</span>
        </template>
        <CAIcon v-if="conversation.isMuted" icon="icon-[ca--bell-off]" class="ml-auto text-sm! text-subtle-foreground" />
      </span>
    </span>
  </button>
  <NDropdown
    trigger="manual"
    placement="bottom-start"
    :show="Boolean(menuPosition)"
    :x="menuPosition?.x ?? 0"
    :y="menuPosition?.y ?? 0"
    :options="options"
    @select="handleSelect"
    @clickoutside="menuPosition = undefined"
  />
</template>
