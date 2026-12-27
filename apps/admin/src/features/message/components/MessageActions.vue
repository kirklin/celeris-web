<script setup lang="ts">
import type { Message } from "@celeris/api/model";
import type { DropdownOption } from "naive-ui";
import { renderIcon } from "@celeris/vue";
import { useMessageStore } from "~/stores/message";
import { QUICK_REACTION } from "../emojis";
import { useMessageView } from "../useMessageView";
import EmojiPicker from "./EmojiPicker.vue";

const { message } = defineProps<{
  message: Message;
}>();

const BUTTON_CLASS = "h-6! w-8! rounded-none!";

const { t } = useI18n();
const { copy } = useCopy();
const messageStore = useMessageStore();
const { current, setDraft } = useMessageView();

const isMenuOpen = ref(false);
const options = computed<DropdownOption[]>(() => [
  ...(message.content.type === "text" ? [{ key: "copy", label: t("common.copy"), icon: renderIcon("icon-[ca--copy]") }] : []),
  ...(message.isMine ? [{ key: "recall", label: t("message.recall"), icon: renderIcon("icon-[ca--undo]") }] : []),
]);

function react(emoji: string) {
  messageStore.react(current.value!.id, message.id, emoji);
}

function handleSelect(key: string) {
  if (key === "copy" && message.content.type === "text") {
    copy(message.content.text);
  } else if (key === "recall") {
    messageStore.recall(current.value!.id, message.id);
  }
}
</script>

<template>
  <!-- One bar, divided by lines. 连成一条的操作栏，以细线分隔 -->
  <div v-if="current?.type !== 'bot'" class="divide-x divide-border overflow-hidden rounded-md border border-border bg-popover" @click.stop>
    <CAIconButton :label="t('message.like')" icon="icon-[ca--thumb-up]" placement="top" :class="BUTTON_CLASS" @click="react(QUICK_REACTION)" />
    <EmojiPicker :label="t('message.moreReactions')" :class="BUTTON_CLASS" @select="react" />
    <CAIconButton :label="t('message.reply')" icon="icon-[ca--reply]" placement="top" :class="BUTTON_CLASS" @click="setDraft(current!.id, { replyToId: message.id })" />
    <NDropdown v-if="options.length" v-model:show="isMenuOpen" :options="options" trigger="click" placement="bottom-end" @select="handleSelect">
      <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" placement="top" :tooltip-disabled="isMenuOpen" :class="BUTTON_CLASS" />
    </NDropdown>
  </div>
</template>
