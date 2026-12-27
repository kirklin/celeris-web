<script setup lang="ts">
import { useChat } from "../useChat";
import AssistantAvatar from "./AssistantAvatar.vue";
import AssistantForm from "./AssistantForm.vue";
import ConversationMenu from "./ConversationMenu.vue";

const { t } = useI18n();
const { assistant, history, conversation: selected, selectConversation, rateAssistant } = useChat();

const isFormOpen = ref(false);
const ratings = computed(() => [
  { key: "like" as const, icon: "icon-[tabler--thumb-up]", activeIcon: "icon-[tabler--thumb-up-filled]", count: assistant.value.likes },
  { key: "dislike" as const, icon: "icon-[tabler--thumb-down]", activeIcon: "icon-[tabler--thumb-down-filled]", count: assistant.value.dislikes },
]);
</script>

<template>
  <aside class="flex h-full flex-col">
    <div class="shrink-0 border-b border-border p-4">
      <div class="flex items-center gap-3">
        <AssistantAvatar :name="assistant.name" />
        <h2 class="min-w-0 flex-1 truncate font-medium">
          {{ assistant.name }}
        </h2>
        <CAIconButton :label="t('chat.editAssistant')" icon="icon-[tabler--pencil]" placement="left" @click="isFormOpen = true" />
      </div>
      <p class="mt-3 text-sm wrap-anywhere text-muted-foreground">
        {{ assistant.prompt || assistant.description }}
      </p>
      <div class="mt-3 flex gap-1">
        <button
          v-for="{ key, icon, activeIcon, count } in ratings"
          :key="key"
          type="button"
          class="-ml-2 flex h-7 items-center gap-1.5 rounded-md px-2 text-sm tabular-nums transition-colors hover:bg-hover not-first:ml-0"
          :class="assistant.rating === key ? 'text-link' : 'text-muted-foreground'"
          :aria-label="t(`chat.${key}`)"
          :aria-pressed="assistant.rating === key"
          @click="rateAssistant(key)"
        >
          <CAIcon :icon="assistant.rating === key ? activeIcon : icon" class="text-base!" />
          {{ count }}
        </button>
      </div>
    </div>

    <h3 class="shrink-0 px-4 pt-4 pb-2 text-sm text-muted-foreground">
      {{ t("chat.history") }}
    </h3>
    <NScrollbar class="min-h-0 flex-1">
      <ul class="px-2 pb-2">
        <li
          v-for="conversation in history"
          :key="conversation.id"
          class="group flex items-center rounded-lg pr-1 transition-colors"
          :class="conversation.id === selected?.id ? 'bg-primary-soft' : 'hover:bg-hover'"
        >
          <button
            type="button"
            class="h-9 min-w-0 flex-1 truncate rounded-lg px-2 text-left"
            :class="{ 'text-link': conversation.id === selected?.id }"
            :aria-current="conversation.id === selected?.id"
            @click="selectConversation(conversation.id)"
          >
            {{ conversation.title }}
          </button>
          <span class="flex opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
            <ConversationMenu :conversation="conversation" />
          </span>
        </li>
      </ul>
      <NEmpty v-if="!history.length" :description="t('chat.noHistory')" class="py-8" />
    </NScrollbar>
    <AssistantForm v-model:show="isFormOpen" :assistant="assistant" />
  </aside>
</template>
