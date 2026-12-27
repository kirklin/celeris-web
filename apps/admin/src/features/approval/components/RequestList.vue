<script setup lang="ts">
import type { ApprovalRequest } from "@celeris/api/model";
import type { PresetPrimaryColor } from "@celeris/theme";
import EmptyApprovalIllustration from "~/shared/illustrations/EmptyApprovalIllustration.vue";
import { useApprovalStore } from "~/stores/approval";
import { useOrganizationStore } from "~/stores/organization";
import RequestDetail from "./RequestDetail.vue";

const { requests } = defineProps<{
  requests: ApprovalRequest[];
  emptyText: string;
}>();

const { t } = useI18n();
const approvalStore = useApprovalStore();
const { getMemberName } = useOrganizationStore();
const { formatRelative } = useFormatTime();

const keyword = ref("");
const results = computed(() => requests
  .map(request => ({ ...request, form: approvalStore.getForm(request.formId), applicant: getMemberName(request.applicantId) }))
  .filter(({ id, form, applicant, items }) =>
    `${id} ${form?.name} ${applicant} ${items.map(({ value }) => value).join(" ")}`.toLowerCase().includes(keyword.value.trim().toLowerCase())));

const openedId = ref<string>();
const isDetailOpen = ref(false);

function openDetail(id: string) {
  openedId.value = id;
  isDetailOpen.value = true;
}
</script>

<template>
  <div class="pt-1">
    <NInput v-if="requests.length" v-model:value="keyword" :placeholder="t('approval.searchRequest')" clearable class="mb-3 md:max-w-64">
      <template #prefix>
        <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
      </template>
    </NInput>

    <ul v-if="results.length" class="divide-y divide-border border-y border-border">
      <li v-for="{ id, form, applicant, items, status, createdAt } in results" :key="id">
        <button type="button" class="flex w-full items-center gap-3 px-1 py-3 text-left transition-colors hover:bg-hover md:px-3" @click="openDetail(id)">
          <AppTile v-if="form" :icon="form.icon" :color="form.color as PresetPrimaryColor" :size="36" />
          <span class="min-w-0 flex-1">
            <span class="block truncate">{{ t("approvalRequest.title", { name: applicant, form: form?.name }) }}</span>
            <span class="block truncate text-sm text-muted-foreground">
              {{ items.slice(0, 3).map(({ label, value }) => `${label}: ${value}`).join(" · ") }}
            </span>
          </span>
          <span class="flex shrink-0 flex-col items-end gap-0.5 text-sm md:flex-row md:items-center md:gap-6">
            <ApprovalStatusText :status="status" class="md:order-2 md:w-24" />
            <span class="text-muted-foreground tabular-nums">{{ formatRelative(createdAt) }}</span>
          </span>
        </button>
      </li>
    </ul>
    <template v-else-if="!approvalStore.isPending">
      <NEmpty v-if="requests.length" :description="t('common.noResults')" class="py-12" />
      <div v-else class="flex flex-col items-center gap-4 py-12 text-muted-foreground">
        <EmptyApprovalIllustration />
        {{ emptyText }}
      </div>
    </template>

    <NDrawer v-model:show="isDetailOpen" :width="440">
      <RequestDetail v-if="openedId" :request-id="openedId" @decided="isDetailOpen = false" />
    </NDrawer>
  </div>
</template>
