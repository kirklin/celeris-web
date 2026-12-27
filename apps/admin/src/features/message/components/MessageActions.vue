<script setup lang="ts">
import type { Message } from "@celeris/api/model";
import type { DropdownOption } from "naive-ui";
import { renderIcon } from "@celeris/vue";
import { useMessageStore } from "~/stores/message";
import { QUICK_REACTIONS } from "../emojis";
import { useMessageView } from "../useMessageView";
import EmojiPicker from "./EmojiPicker.vue";

const { message } = defineProps<{
  message: Message;
}>();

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
  <div v-if="current?.type !== 'bot'" class="items-center rounded-lg border border-border bg-popover p-0.5 shadow-block" @click.stop>
    <button
      v-for="emoji in QUICK_REACTIONS.slice(0, 3)"
      :key="emoji"
      type="button"
      class="flex size-7 items-center justify-center rounded-md transition-colors hover:bg-hover"
      :aria-label="t('message.reactWith', { emoji })"
      @click="react(emoji)"
    >
      {{ emoji }}
    </button>
    <EmojiPicker :label="t('message.moreReactions')" class="size-7!" @select="react" />
    <CAIconButton :label="t('message.reply')" icon="icon-[ca--reply]" placement="top" class="size-7!" @click="setDraft(current!.id, { replyToId: message.id })" />
    <NDropdown v-if="options.length" v-model:show="isMenuOpen" :options="options" trigger="click" placement="bottom-end" @select="handleSelect">
      <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" placement="top" :tooltip-disabled="isMenuOpen" class="size-7!" />
    </NDropdown>
  </div>
</template>
