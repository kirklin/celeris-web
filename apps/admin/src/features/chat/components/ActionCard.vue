<script setup lang="ts">
import type { ChatMessage } from "../types";
import { useChat } from "../useChat";

const { message } = defineProps<{
  message: ChatMessage;
}>();

const { t } = useI18n();
const { getPlugin, decideAction } = useChat();

const action = computed(() => message.action!);
const plugin = computed(() => getPlugin(action.value.pluginId));
</script>

<template>
  <!-- What the assistant wants to do, or did. 助手希望执行或已经执行的操作 -->
  <div class="flex flex-wrap items-center gap-3 rounded-xl border border-border p-3">
    <AppTile v-if="plugin" :icon="plugin.icon" :color="plugin.color" :size="36" />
    <div class="min-w-40 flex-1">
      <p>{{ action.text }}</p>
      <p class="text-sm text-muted-foreground">
        {{ plugin?.name }}
      </p>
    </div>
    <div v-if="action.status === 'pending'" class="flex gap-2">
      <NButton size="small" @click="decideAction(message, false)">
        {{ t("chat.reject") }}
      </NButton>
      <NButton type="primary" size="small" @click="decideAction(message, true)">
        {{ t("chat.allow") }}
      </NButton>
    </div>
    <span v-else class="flex items-center gap-1.5 text-sm" :class="action.status === 'done' ? 'text-success' : 'text-muted-foreground'">
      <CAIcon :icon="action.status === 'done' ? 'icon-[ca--success]' : 'icon-[ca--error]'" class="text-base!" />
      {{ t(action.status === "done" ? "chat.actionDone" : "chat.actionRejected") }}
    </span>
  </div>
</template>
