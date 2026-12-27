<script setup lang="ts">
import type { Message } from "@celeris/api/model";
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";
import { useDemoReplies } from "../useDemoReplies";
import { useMessageView } from "../useMessageView";

const { message } = defineProps<{
  message: Message;
}>();

const { t } = useI18n();
const messageStore = useMessageStore();
const { currentMember } = useOrganizationStore();
const { current, members } = useMessageView();
const { answer } = useDemoReplies();

const others = computed(() => members.value.filter(({ id }) => id !== currentMember?.id));
const readers = computed(() => others.value.filter(({ id }) => message.readByIds?.includes(id)));
const waiting = computed(() => others.value.filter(({ id }) => !message.readByIds?.includes(id)));
const isReadByAll = computed(() => waiting.value.length === 0);

const label = computed(() => {
  if (current.value?.type === "direct") {
    return t(isReadByAll.value ? "message.read" : "message.unread");
  }
  return isReadByAll.value ? t("message.readByAll") : t("message.readBy", { count: readers.value.length });
});

async function handleResend() {
  if (await messageStore.resend(current.value!.id, message)) {
    answer(current.value!, message.content.type === "text" ? message.content.text : "");
  }
}
</script>

<template>
  <NSpin v-if="messageStore.sendingIds.includes(message.id)" :size="14" class="mb-1" />
  <CAIconButton v-else-if="messageStore.failedIds.includes(message.id)" :label="t('message.resend')" icon="icon-[ca--error-filled]" class="text-error!" @click="handleResend" />
  <CATooltip v-else-if="current?.type === 'direct'" :text="label">
    <span class="mb-1 flex text-base" :class="isReadByAll ? 'text-link' : 'text-subtle-foreground'">
      <span :class="isReadByAll ? 'icon-[ca--check-double]' : 'icon-[ca--check]'" aria-hidden="true" />
      <span class="sr-only">{{ label }}</span>
    </span>
  </CATooltip>
  <!-- In a group it matters who has read it. 群组中可以查看哪些成员已读 -->
  <NPopover v-else trigger="click" placement="left-end" :show-arrow="false" class="p-3!">
    <template #trigger>
      <button type="button" class="mb-1 flex text-base" :class="isReadByAll ? 'text-link' : 'text-subtle-foreground hover:text-foreground'" :aria-label="label" :title="label">
        <span :class="readers.length ? 'icon-[ca--check-double]' : 'icon-[ca--check]'" aria-hidden="true" />
      </button>
    </template>
    <div class="flex max-h-64 gap-6 overflow-y-auto">
      <div v-for="{ title, people } in [{ title: t('message.readTitle', { count: readers.length }), people: readers }, { title: t('message.unreadTitle', { count: waiting.length }), people: waiting }]" :key="title" class="w-32">
        <p class="mb-2 text-sm text-muted-foreground">
          {{ title }}
        </p>
        <ul class="flex flex-col gap-2">
          <li v-for="{ id, name } in people" :key="id" class="flex items-center gap-2">
            <NameAvatar :name="name" :size="24" />
            <span class="truncate">{{ name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </NPopover>
</template>
