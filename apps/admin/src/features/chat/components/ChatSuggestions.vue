<script setup lang="ts">
import { SUGGESTIONS } from "../demoData";
import { useChat } from "../useChat";

const { t } = useI18n();
const { getSkill, draft, send } = useChat();

const suggestions = computed(() => SUGGESTIONS.map(({ topic, skillId }) => ({ text: t(`chat.topics.${topic}`), skill: getSkill(skillId)! })));
</script>

<template>
  <section>
    <h2 class="mb-2 px-1 text-sm text-subtle-foreground">
      {{ t("chat.suggestions") }}
    </h2>
    <ul class="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <li v-for="{ text, skill } in suggestions" :key="text">
        <button type="button" class="flex w-full items-center gap-2 rounded-xl bg-sunken px-3 py-2.5 text-left transition-colors hover:bg-hover" @click="send({ ...draft, text, skillId: skill.id })">
          <CAIcon :icon="skill.icon" class="text-link" />
          <span class="shrink-0 text-link">{{ skill.name }}</span>
          <span class="truncate">{{ text }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>
