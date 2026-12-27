<script setup lang="ts">
import type { DropdownOption } from "naive-ui";
import type { Skill } from "../types";
import { renderIcon } from "@celeris/vue";
import { useChat } from "../useChat";
import SkillForm from "./SkillForm.vue";

const { t } = useI18n();
const dialog = useDialog();
const { plugins, togglePlugin, skills, startConversation, deleteSkill } = useChat();

const options = computed<DropdownOption[]>(() => [
  { key: "edit", label: t("common.edit"), icon: renderIcon("icon-[ca--edit]") },
  { key: "delete", label: t("common.delete"), icon: renderIcon("icon-[ca--trash]") },
]);

const isFormOpen = ref(false);
const editedSkill = ref<Skill>();

function openForm(skill?: Skill) {
  editedSkill.value = skill;
  isFormOpen.value = true;
}

function handleSelect(key: string, skill: Skill) {
  if (key === "edit") {
    openForm(skill);
    return;
  }
  dialog.error({
    title: t("chat.deleteSkill", { name: skill.name }),
    showIcon: false,
    content: t("chat.deleteHint"),
    positiveText: t("common.delete"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => deleteSkill(skill.id),
  });
}
</script>

<template>
  <div class="overflow-y-auto">
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-6">
      <section>
        <h2 class="mb-3 text-base font-medium">
          {{ t("chat.plugin") }}
        </h2>
        <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <li v-for="{ id, name, description, icon, color, isEnabled } in plugins" :key="id" class="flex items-center gap-3 rounded-xl border border-border p-3">
            <AppTile :icon="icon" :color="color" />
            <span class="min-w-0 flex-1">
              <span class="block truncate">{{ name }}</span>
              <span class="block truncate text-sm text-muted-foreground">{{ description }}</span>
            </span>
            <NSwitch :value="isEnabled" :aria-label="name" @update:value="togglePlugin(id)" />
          </li>
        </ul>
      </section>

      <section>
        <div class="mb-3 flex items-center justify-between">
          <h2 class="text-base font-medium">
            {{ t("chat.skill") }}
          </h2>
          <NButton size="small" @click="openForm()">
            {{ t("chat.createSkill") }}
          </NButton>
        </div>
        <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <li v-for="skill in skills" :key="skill.id" class="group relative">
            <button type="button" class="flex w-full items-center gap-3 rounded-xl border border-border p-3 text-left transition-colors hover:border-primary" @click="startConversation({ skillId: skill.id })">
              <AppTile :icon="skill.icon" :color="skill.color" />
              <span class="min-w-0 flex-1">
                <span class="block truncate">{{ skill.name }}</span>
                <span class="block truncate text-sm text-muted-foreground">{{ skill.description || skill.prompt }}</span>
              </span>
            </button>
            <NDropdown v-if="!skill.isBuiltIn" :options="options" trigger="click" placement="bottom-end" @select="(key: string) => handleSelect(key, skill)">
              <span class="absolute top-1/2 right-2 flex -translate-y-1/2 rounded-md bg-panel opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
                <CAIconButton :label="t('common.more')" icon="icon-[ca--more]" tooltip-disabled />
              </span>
            </NDropdown>
          </li>
        </ul>
      </section>
    </div>
    <SkillForm v-model:show="isFormOpen" :skill="editedSkill" />
  </div>
</template>
