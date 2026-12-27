<script setup lang="ts">
import type { MessageContent } from "@celeris/api/model";
import type { MentionInst } from "naive-ui";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";
import { useDemoReplies } from "../useDemoReplies";
import { useMessageView } from "../useMessageView";
import EmojiPicker from "./EmojiPicker.vue";

const { t } = useI18n();
const messageStore = useMessageStore();
const { currentMember } = useOrganizationStore();
const { current, members, getName, getSenderName, getSummary, drafts, setDraft } = useMessageView();
const { answer } = useDemoReplies();

const conversationId = computed(() => current.value!.id);
const inputRef = useTemplateRef<MentionInst>("input");
const wrapperRef = useTemplateRef<HTMLElement>("wrapper");

// Every conversation keeps its own draft
// 每个会话分别保存草稿
const text = computed({
  get: () => drafts.value[conversationId.value]?.text ?? "",
  set: value => setDraft(conversationId.value, { text: value }),
});
const repliedMessage = computed(() => {
  const id = drafts.value[conversationId.value]?.replyToId;
  return id === undefined ? undefined : current.value?.messages.find(message => message.id === id);
});
const canSend = computed(() => Boolean(text.value.trim()));

const mentionOptions = computed(() => current.value?.type === "group"
  ? [t("message.everyone"), ...members.value.filter(({ id }) => id !== currentMember?.id).map(({ name }) => name)].map(name => ({ value: name, label: name }))
  : []);
const isMentionOpen = ref(false);

function focus() {
  inputRef.value?.focus();
}

// Whoever replies or edits a recalled message goes on typing
// 点击回复或重新编辑后，可以直接继续输入
watch([conversationId, () => repliedMessage.value?.id], () => nextTick(focus), { flush: "post" });

async function send(content: MessageContent) {
  const conversation = current.value!;
  const replyToId = repliedMessage.value?.id;
  setDraft(conversation.id, { replyToId: undefined });
  if (await messageStore.send(conversation.id, content, replyToId)) {
    await answer(conversation, content.type === "text" ? content.text : undefined);
  }
}

function sendText() {
  if (canSend.value) {
    const content = { type: "text", text: text.value.trim() } as const;
    text.value = "";
    send(content);
  }
}

function handleEnter(event: KeyboardEvent) {
  // Shift + Enter starts a new line. Enter may also choose a person, or confirm a candidate of an input method
  // Shift + Enter 换行；回车也可能用于选择提及的成员，或在输入法中选词
  if (!event.shiftKey && !event.isComposing && !isMentionOpen.value) {
    event.preventDefault();
    event.stopPropagation();
    sendText();
  }
}

/**
 * Insert a text where the cursor is
 * 在光标处插入文本
 */
async function insert(value: string) {
  const element = wrapperRef.value?.querySelector("textarea");
  const start = element?.selectionStart ?? text.value.length;
  const end = element?.selectionEnd ?? start;
  text.value = text.value.slice(0, start) + value + text.value.slice(end);
  await nextTick();
  focus();
  element?.setSelectionRange(start + value.length, start + value.length);
}

// Files stay in this browser. A real app uploads them and sends the address it gets back
// 文件只保留在当前浏览器中；实际应用应先上传文件，再发送返回的地址
function sendFiles(files: Iterable<File>) {
  for (const file of files) {
    const url = URL.createObjectURL(file);
    send(file.type.startsWith("image/")
      ? { type: "image", url, name: file.name }
      : { type: "file", url, name: file.name, size: file.size });
  }
}

const { open: openFileDialog, onChange } = useFileDialog({ reset: true });
onChange(files => sendFiles(files ?? []));

const { isOverDropZone } = useDropZone(wrapperRef, files => sendFiles(files ?? []));

function handlePaste(event: ClipboardEvent) {
  const files = event.clipboardData?.files;
  if (files?.length) {
    event.preventDefault();
    sendFiles(files);
  }
}
</script>

<template>
  <form v-if="current" class="px-3 pb-3 md:px-4 md:pb-4" @submit.prevent="sendText">
    <div
      ref="wrapper"
      class="rounded-xl border bg-panel transition-colors focus-within:border-primary"
      :class="isOverDropZone ? 'border-primary bg-primary-soft' : 'border-input'"
      @keydown.enter.capture="handleEnter"
      @paste="handlePaste"
    >
      <div v-if="repliedMessage" class="flex items-center gap-2 px-3 pt-2 text-sm text-muted-foreground">
        <CAIcon icon="icon-[ca--reply]" class="text-base!" />
        <span class="min-w-0 flex-1 truncate">{{ t("message.replyTo", { name: getSenderName(repliedMessage) }) }}: {{ getSummary(repliedMessage) }}</span>
        <CAIconButton :label="t('message.cancelReply')" icon="icon-[ca--close]" class="size-6!" @click="setDraft(conversationId, { replyToId: undefined })" />
      </div>
      <NMention
        ref="input"
        v-model:value="text"
        type="textarea"
        :options="mentionOptions"
        :placeholder="t('message.inputPlaceholder', { name: getName(current) })"
        :autosize="{ minRows: 1, maxRows: 8 }"
        :bordered="false"
        placement="top-start"
        class="[&_.ca-input]:bg-transparent!"
        @update:show="(isShown: boolean) => isMentionOpen = isShown && mentionOptions.length > 0"
      />
      <div class="flex items-center gap-0.5 px-1.5 pb-1.5">
        <EmojiPicker :label="t('message.emoji')" @select="insert" />
        <CAIconButton v-if="current.type === 'group'" :label="t('message.mention')" icon="icon-[ca--at]" placement="top" :tooltip-disabled="isMentionOpen" @click="insert('@')" />
        <CAIconButton :label="t('message.sendImage')" icon="icon-[ca--image]" placement="top" @click="openFileDialog({ accept: 'image/*' })" />
        <CAIconButton :label="t('message.sendFile')" icon="icon-[ca--paperclip]" placement="top" @click="openFileDialog({ accept: '*' })" />
        <NButton type="primary" attr-type="submit" circle size="small" :disabled="!canSend" :aria-label="t('message.send')" class="ml-auto!">
          <template #icon>
            <CAIcon icon="icon-[ca--arrow-up]" />
          </template>
        </NButton>
      </div>
    </div>
  </form>
</template>
