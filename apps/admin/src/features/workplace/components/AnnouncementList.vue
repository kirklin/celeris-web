<script setup lang="ts">
import type { Announcement } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";
import { useWorkplace } from "../useWorkplace";

const { t } = useI18n();
const { getDepartmentName } = useOrganizationStore();
const { announcements, readAnnouncement } = useWorkplace();
const { formatDay } = useFormatTime();

const opened = shallowRef<Announcement>();
const isOpen = ref(false);

function open(announcement: Announcement) {
  opened.value = announcement;
  isOpen.value = true;
  readAnnouncement(announcement.id);
}
</script>

<template>
  <PageSection :title="t('workplace.announcements')">
    <ul class="-mx-2 -mb-2">
      <li v-for="announcement in announcements" :key="announcement.id">
        <button type="button" class="flex w-full items-baseline gap-2 rounded-lg p-2 text-left transition-colors hover:bg-hover" @click="open(announcement)">
          <span class="size-1.5 shrink-0 -translate-y-0.5 rounded-full" :class="{ 'bg-error': !announcement.isRead }">
            <span v-if="!announcement.isRead" class="sr-only">{{ t("workplace.unread") }}</span>
          </span>
          <span class="min-w-0 flex-1 truncate">{{ announcement.title }}</span>
          <span class="shrink-0 text-sm text-muted-foreground">{{ getDepartmentName(announcement.departmentId) }} · {{ formatDay(announcement.publishedAt) }}</span>
        </button>
      </li>
    </ul>

    <NModal v-model:show="isOpen" preset="card" :title="opened?.title" class="w-[min(30rem,calc(100vw-2rem))]!">
      <template v-if="opened">
        <p class="mb-3 text-sm text-muted-foreground">
          {{ getDepartmentName(opened.departmentId) }} · {{ formatDay(opened.publishedAt) }}
        </p>
        <p class="whitespace-pre-wrap">
          {{ opened.content }}
        </p>
      </template>
    </NModal>
  </PageSection>
</template>
