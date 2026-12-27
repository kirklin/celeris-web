<script setup lang="ts">
import { useOrganizationStore } from "~/stores/organization";
import { useWorkplace } from "../useWorkplace";

const { t, locale } = useI18n();
const { getMemberName } = useOrganizationStore();
const { events } = useWorkplace();
const { now, formatClock } = useFormatTime();

const today = computed(() => new Intl.DateTimeFormat(locale.value, { month: "short", day: "numeric", weekday: "short" }).format(now.value));

function getState({ startsAt, endsAt }: { startsAt: number; endsAt: number }): "past" | "now" | "next" {
  const time = now.value.getTime();
  return time > endsAt ? "past" : time >= startsAt ? "now" : "next";
}
</script>

<template>
  <PageSection :title="t('workplace.events')">
    <template #extra>
      <span class="text-sm text-muted-foreground">{{ today }}</span>
    </template>
    <ul class="flex flex-col gap-3">
      <li v-for="event in events" :key="event.id" class="flex gap-3" :class="{ 'opacity-60': getState(event) === 'past' }">
        <span class="w-0.5 shrink-0 rounded-full" :class="getState(event) === 'past' ? 'bg-input' : 'bg-primary'" />
        <div class="min-w-0 flex-1">
          <p class="flex items-center gap-2">
            <span class="truncate">{{ event.title }}</span>
            <span v-if="getState(event) === 'now'" class="shrink-0 text-sm text-link">{{ t("workplace.inProgress") }}</span>
          </p>
          <p class="truncate text-sm text-muted-foreground">
            {{ formatClock(event.startsAt) }} - {{ formatClock(event.endsAt) }} · {{ event.location }}
          </p>
        </div>
        <span class="flex shrink-0 items-center -space-x-1.5" :title="event.memberIds.map(getMemberName).join(', ')">
          <NameAvatar v-for="id in event.memberIds.slice(0, 3)" :key="id" :name="getMemberName(id)" :size="24" class="ring-2 ring-panel" />
          <span v-if="event.memberIds.length > 3" class="pl-2.5 text-sm text-muted-foreground">+{{ event.memberIds.length - 3 }}</span>
        </span>
      </li>
    </ul>
  </PageSection>
</template>
