<script setup lang="ts">
import { formatToDate, getDaysAgo } from "@celeris/core/utils";
import { useApprovalStore } from "~/stores/approval";
import { useWorkplace } from "../useWorkplace";

const { t, locale } = useI18n();
const { waitingForMe } = storeToRefs(useApprovalStore());
const { tasks, toggleTask, addTask } = useWorkplace();

const title = ref("");

function handleAdd() {
  if (title.value.trim()) {
    addTask({ title: title.value.trim(), dueDate: formatToDate() });
    title.value = "";
  }
}

function formatDueDate(dueDate: string): string {
  const daysLeft = getDaysLeft(dueDate);
  if (daysLeft === 0 || daysLeft === 1) {
    return t(daysLeft ? "workplace.tomorrow" : "common.today");
  }
  return new Intl.DateTimeFormat(locale.value, { month: "short", day: "numeric" }).format(new Date(`${dueDate}T00:00`));
}

function getDaysLeft(dueDate: string): number {
  return -getDaysAgo(new Date(`${dueDate}T00:00`).getTime());
}
</script>

<template>
  <PageSection :title="t('workplace.tasks')">
    <RouterLink
      v-if="waitingForMe.length"
      :to="{ name: 'Approval', state: createEntryState({ tab: 'waiting' }) }"
      class="mb-1 flex items-center gap-2 rounded-lg bg-primary-soft px-3 py-2 text-link"
    >
      <CAIcon icon="icon-[ca--approval]" />
      <span class="flex-1">{{ t("workplace.waitingApprovals", { count: waitingForMe.length }) }}</span>
      <CAIcon icon="icon-[ca--chevron-right]" class="text-base!" />
    </RouterLink>

    <ul>
      <li v-for="{ id, title: taskTitle, dueDate, isDone } in tasks" :key="id" class="flex items-center gap-2.5 py-2">
        <NCheckbox :checked="isDone" :aria-label="taskTitle" @update:checked="toggleTask(id)" />
        <span class="min-w-0 flex-1 truncate" :class="{ 'text-subtle-foreground line-through': isDone }" :title="taskTitle">{{ taskTitle }}</span>
        <span class="shrink-0 text-sm" :class="!isDone && getDaysLeft(dueDate) <= 0 ? 'text-error' : 'text-muted-foreground'">{{ formatDueDate(dueDate) }}</span>
      </li>
    </ul>

    <form class="mt-1" @submit.prevent="handleAdd">
      <NInput v-model:value="title" :placeholder="t('workplace.addTask')" :maxlength="60">
        <template #prefix>
          <CAIcon icon="icon-[ca--plus]" class="text-base! text-subtle-foreground" />
        </template>
      </NInput>
    </form>
  </PageSection>
</template>
