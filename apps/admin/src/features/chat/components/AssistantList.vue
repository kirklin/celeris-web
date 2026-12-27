<script setup lang="ts">
import { useChat } from "../useChat";
import AssistantAvatar from "./AssistantAvatar.vue";
import AssistantForm from "./AssistantForm.vue";

const { t } = useI18n();
const { assistants, assistant: selected, selectAssistant } = useChat();

const search = ref("");
const isFormOpen = ref(false);

const results = computed(() => {
  const keyword = search.value.trim().toLowerCase();
  return assistants.value.filter(({ name, description }) => `${name} ${description}`.toLowerCase().includes(keyword));
});
</script>

<template>
  <aside class="flex h-full flex-col">
    <div class="flex h-14 shrink-0 items-center gap-1 px-3">
      <NInput v-model:value="search" :placeholder="t('chat.searchAssistant')" clearable size="small">
        <template #prefix>
          <CAIcon icon="icon-[tabler--search]" class="text-base! text-subtle-foreground" />
        </template>
      </NInput>
      <CAIconButton :label="t('chat.createAssistant')" icon="icon-[tabler--plus]" @click="isFormOpen = true" />
    </div>
    <NScrollbar class="min-h-0 flex-1">
      <ul class="px-2 pb-2">
        <li v-for="{ id, name, description } in results" :key="id">
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors"
            :class="id === selected.id ? 'bg-primary-soft' : 'hover:bg-hover'"
            :aria-current="id === selected.id"
            @click="selectAssistant(id)"
          >
            <AssistantAvatar :name="name" />
            <span class="min-w-0 flex-1">
              <span class="block truncate" :class="{ 'text-link': id === selected.id }">{{ name }}</span>
              <span class="block truncate text-sm text-muted-foreground">{{ description }}</span>
            </span>
          </button>
        </li>
      </ul>
      <NEmpty v-if="!results.length" :description="t('chat.noAssistants')" class="py-8" />
    </NScrollbar>
    <AssistantForm v-model:show="isFormOpen" />
  </aside>
</template>
