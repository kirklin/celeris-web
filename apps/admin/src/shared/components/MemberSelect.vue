<script setup lang="ts">
import type { Member } from "@celeris/api/model";
import type { SelectOption } from "naive-ui";
import NameAvatar from "./NameAvatar.vue";

const { members, isMultiple } = defineProps<{
  members: Member[];
  isMultiple?: boolean;
  placeholder?: string;
}>();

const value = defineModel<string | string[] | null>("value", { required: true });

const { t } = useI18n();

const options = computed(() => members.map(({ id, name, title }) => ({ value: id, label: name, title })));

function renderLabel(option: SelectOption) {
  return h("span", { class: "flex items-center gap-2 py-1" }, [
    h(NameAvatar, { name: String(option.label), size: 24 }),
    h("span", { class: "shrink-0" }, String(option.label)),
    h("span", { class: "truncate text-sm text-muted-foreground" }, String(option.title)),
  ]);
}

// Whoever is looked for may be known by the name or by the job
// 可以按姓名或职务查找
function matches(pattern: string, option: SelectOption): boolean {
  return `${option.label} ${option.title}`.toLowerCase().includes(pattern.trim().toLowerCase());
}

// In the box there is only room for the name
// 输入框中只显示姓名
const renderTag = isMultiple ? undefined : ({ option }: { option: SelectOption }) => String(option.label);
</script>

<template>
  <NSelect
    v-model:value="value"
    :options="options"
    :multiple="isMultiple"
    :placeholder="placeholder ?? t('common.selectMember')"
    :render-label="renderLabel"
    :render-tag="renderTag"
    :filter="matches"
    max-tag-count="responsive"
    filterable
    clearable
  />
</template>
