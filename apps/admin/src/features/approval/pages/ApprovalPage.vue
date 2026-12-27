<script setup lang="ts">
import { useApprovalStore } from "~/stores/approval";
import RequestCatalog from "../components/RequestCatalog.vue";
import RequestList from "../components/RequestList.vue";

const TABS = ["create", "waiting", "decided", "created"] as const;
type ApprovalTab = typeof TABS[number];

const { t } = useI18n();
const { waitingForMe, decidedByMe, createdByMe } = storeToRefs(useApprovalStore());

const entry = useEntryState<{ tab: ApprovalTab; form: string }>();
const tab = ref<ApprovalTab>(entry.tab ?? "create");

const requests = computed(() => ({
  waiting: waitingForMe.value,
  decided: decidedByMe.value,
  created: createdByMe.value,
}));
</script>

<template>
  <PagePanel :title="t('approval.title')">
    <template #tabs>
      <NTabs v-model:value="tab" type="line" class="[&_.ca-tabs-nav]:border-0!">
        <NTab v-for="name in TABS" :key="name" :name="name">
          {{ t(`approval.tabs.${name}`) }}
          <!-- Only what waits for the user is worth counting. 只有等待用户处理的申请才显示数量 -->
          <span v-if="name === 'waiting' && requests.waiting.length" class="ml-1.5 text-error tabular-nums">{{ requests.waiting.length }}</span>
        </NTab>
      </NTabs>
    </template>

    <RequestCatalog v-if="tab === 'create'" :initial-form-id="entry.form" @submitted="tab = 'created'" />
    <RequestList v-else :key="tab" :requests="requests[tab]" :empty-text="t(`approval.empty.${tab}`)" />
  </PagePanel>
</template>
