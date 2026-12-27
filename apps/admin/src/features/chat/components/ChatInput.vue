<script setup lang="ts">
import { useChat } from "../useChat";

const { t } = useI18n();
const { replyingId, sendMessage } = useChat();

const text = ref("");
const model = ref("chat-large");
const modelOptions = ["chat-large", "chat-medium", "chat-small"].map(value => ({ value, label: value }));

// Lies on the input box itself, which has its own background in dark mode
// 选择框位于输入框内部，深色模式下不需要自己的背景色
const selectThemeOverrides = { peers: { InternalSelection: { color: "transparent", colorActive: "transparent" } } };

const canSend = computed(() => Boolean(text.value.trim()) && replyingId.value === undefined);

function send() {
  if (canSend.value) {
    sendMessage(text.value.trim());
    text.value = "";
  }
}

function handleEnter(event: KeyboardEvent) {
  // Shift + Enter starts a new line, and Enter may only confirm a candidate of an input method
  // Shift + Enter 换行；使用输入法选词时也会触发回车
  if (!event.shiftKey && !event.isComposing) {
    event.preventDefault();
    send();
  }
}
</script>

<template>
  <form class="mx-auto w-full max-w-3xl px-4 pb-4" @submit.prevent="send">
    <div class="rounded-xl border border-input bg-panel transition-colors focus-within:border-primary">
      <NInput
        v-model:value="text"
        type="textarea"
        :placeholder="t('chat.inputPlaceholder')"
        :autosize="{ minRows: 2, maxRows: 8 }"
        :bordered="false"
        class="bg-transparent! px-1 pt-1"
        @keydown.enter="handleEnter"
      />
      <div class="flex items-center justify-between p-2">
        <NSelect v-model:value="model" :options="modelOptions" size="small" :bordered="false" :theme-overrides="selectThemeOverrides" class="w-36!" :aria-label="t('chat.model')" />
        <NButton type="primary" attr-type="submit" circle size="small" :disabled="!canSend" :aria-label="t('chat.send')">
          <template #icon>
            <CAIcon icon="icon-[tabler--arrow-up]" />
          </template>
        </NButton>
      </div>
    </div>
  </form>
</template>
