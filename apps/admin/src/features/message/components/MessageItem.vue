<script setup lang="ts">
import type { Message } from "@celeris/api/model";
import { formatToDateTime } from "@celeris/core/utils";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";
import { useMessageView } from "../useMessageView";
import MemberPopover from "./MemberPopover.vue";
import MessageActions from "./MessageActions.vue";
import MessageContent from "./MessageContent.vue";
import MessageReceipt from "./MessageReceipt.vue";

const { message } = defineProps<{
  message: Message;
  isGroupStart: boolean;
}>();

const { t } = useI18n();
const messageStore = useMessageStore();
const { currentMember, getMemberName } = useOrganizationStore();
const { current, getSenderName, getSummary, setDraft, highlightedId, jumpTo, getElementId } = useMessageView();
const { formatClock } = useFormatTime();

const isSystem = computed(() => message.content.type === "system" || message.isRecalled);
const repliedMessage = computed(() => current.value?.messages.find(({ id }) => id === message.replyToId));

// Touch screens have no hover, a tap shows the actions there
// 触屏没有悬停状态，点击消息即可显示操作按钮
const itemRef = useTemplateRef<HTMLElement>("item");
const isActive = ref(false);
onClickOutside(itemRef, () => {
  isActive.value = false;
});

function editAgain() {
  if (message.content.type === "text") {
    setDraft(current.value!.id, { text: message.content.text });
  }
}
</script>

<template>
  <div :id="getElementId(message.id)" ref="item">
    <p v-if="isSystem" class="py-3 text-center text-xs text-subtle-foreground">
      {{ getSummary(message) }}
      <button v-if="message.isRecalled && message.isMine && message.content.type === 'text'" type="button" class="ml-1 text-link hover:underline" @click="editAgain">
        {{ t("message.editAgain") }}
      </button>
    </p>

    <div
      v-else
      class="group relative flex gap-2 rounded-lg transition-colors duration-500"
      :class="[
        message.isMine ? 'flex-row-reverse' : '',
        isGroupStart ? 'mt-4' : 'mt-1',
        highlightedId === message.id ? 'bg-primary-soft' : '',
      ]"
      @click="isActive = true"
    >
      <div class="w-8 shrink-0">
        <MemberPopover v-if="isGroupStart" :member-id="message.isMine ? currentMember?.id : message.senderId">
          <AppTile v-if="current?.type === 'bot'" icon="icon-[ca--approval]" color="green" :size="32" />
          <NameAvatar v-else :name="getSenderName(message)" />
        </MemberPopover>
      </div>

      <div class="flex max-w-[min(80%,36rem)] min-w-0 flex-col" :class="message.isMine ? 'items-end' : 'items-start'">
        <p v-if="isGroupStart" class="mb-1 flex items-baseline gap-2 text-xs text-muted-foreground">
          <span v-if="!message.isMine">{{ getSenderName(message) }}</span>
          <time :title="formatToDateTime(message.sentAt)" class="text-subtle-foreground tabular-nums">{{ formatClock(message.sentAt) }}</time>
        </p>

        <div class="flex max-w-full items-end gap-1.5" :class="{ 'flex-row-reverse': message.isMine }">
          <div class="relative min-w-0">
            <MessageContent :content="message.content" :is-mine="message.isMine">
              <template v-if="repliedMessage" #quote>
                <button type="button" class="mb-1.5 block max-w-full truncate border-l-2 border-input pl-2 text-left text-sm text-muted-foreground hover:text-foreground" @click.stop="jumpTo(repliedMessage.id)">
                  {{ getSenderName(repliedMessage) }}: {{ getSummary(repliedMessage) }}
                </button>
              </template>
            </MessageContent>
            <MessageActions
              :message="message"
              class="absolute bottom-full z-10 mb-[-0.5rem] group-focus-within:flex group-hover:flex"
              :class="[message.isMine ? 'right-0' : 'left-0', isActive ? 'flex' : 'hidden']"
            />
          </div>
          <MessageReceipt v-if="message.isMine" :message="message" />
        </div>

        <div v-if="message.reactions?.length" class="mt-1 flex flex-wrap gap-1">
          <CATooltip v-for="{ emoji, memberIds } in message.reactions" :key="emoji" :text="memberIds.map(getMemberName).join(t('message.nameSeparator'))">
            <button
              type="button"
              class="flex h-6 items-center gap-1 rounded-full px-2 text-xs transition-colors"
              :class="memberIds.includes(currentMember?.id ?? '') ? 'bg-primary-soft text-link' : 'bg-sunken text-muted-foreground hover:bg-hover'"
              :aria-pressed="memberIds.includes(currentMember?.id ?? '')"
              @click="messageStore.react(current!.id, message.id, emoji)"
            >
              <span class="text-sm">{{ emoji }}</span>
              <span class="tabular-nums">{{ memberIds.length }}</span>
            </button>
          </CATooltip>
        </div>
      </div>
    </div>
  </div>
</template>
