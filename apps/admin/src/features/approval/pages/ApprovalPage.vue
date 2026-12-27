<script setup lang="ts">
import { useApprovalStore } from "~/stores/approval";
import RequestCatalog from "../components/RequestCatalog.vue";
import RequestList from "../components/RequestList.vue";

type ApprovalTab = "create" | "waiting" | "decided" | "created";

const { t } = useI18n();
const { waitingForMe, decidedByMe, createdByMe } = storeToRefs(useApprovalStore());

const entry = useEntryState<{ tab: ApprovalTab; form: string }>();
const tab = ref<ApprovalTab>(entry.tab ?? "create");

const lists = computed(() => [
  { name: "waiting", requests: waitingForMe.value },
  { name: "decided", requests: decidedByMe.value },
  { name: "created", requests: createdByMe.value },
]);
</script>

<template>
  <PageContainer>
    <PageSection>
      <NTabs v-model:value="tab" type="line" class="-mt-2">
        <NTabPane name="create" :tab="t('approval.tabs.create')">
          <RequestCatalog :initial-form-id="entry.form" @submitted="tab = 'created'" />
        </NTabPane>
        <NTabPane v-for="{ name, requests } in lists" :key="name" :name="name">
          <template #tab>
            {{ t(`approval.tabs.${name}`) }}
            <!-- Only what waits for the user is worth counting. 只有等待用户处理的申请才显示数量 -->
            <span v-if="name === 'waiting' && requests.length" class="ml-1.5 text-error tabular-nums">{{ requests.length }}</span>
          </template>
          <RequestList :requests="requests" :empty-text="t(`approval.empty.${name}`)" />
        </NTabPane>
      </NTabs>
    </PageSection>
  </PageContainer>
</template>
