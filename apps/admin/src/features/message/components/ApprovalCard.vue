<script setup lang="ts">
import { useApprovalStore } from "~/stores/approval";
import { useOrganizationStore } from "~/stores/organization";

const { requestId } = defineProps<{
  requestId: string;
}>();

const { t } = useI18n();
const message = useMessage();
const approvalStore = useApprovalStore();
const { getMemberName } = useOrganizationStore();

const request = computed(() => approvalStore.getRequest(requestId));
const canDecide = computed(() => Boolean(request.value && approvalStore.isWaitingForMe(request.value)));
const decidingAs = ref<"approve" | "reject">();

async function decide(isApproved: boolean) {
  decidingAs.value = isApproved ? "approve" : "reject";
  try {
    await approvalStore.decide({ requestId, isApproved });
    message.success(t(`approvalRequest.${isApproved ? "approved" : "rejected"}`));
  } finally {
    decidingAs.value = undefined;
  }
}
</script>

<template>
  <div v-if="request" class="w-80 max-w-full rounded-xl border border-border bg-panel p-4">
    <p class="mb-2 flex items-start gap-3">
      <span class="min-w-0 flex-1 font-medium">{{ t("approvalRequest.title", { name: getMemberName(request.applicantId), form: approvalStore.getForm(request.formId)?.name }) }}</span>
      <ApprovalStatusText v-if="!canDecide" :status="request.status" class="shrink-0 text-sm" />
    </p>
    <dl class="flex flex-col gap-1">
      <div v-for="{ label, value } in request.items" :key="label" class="flex gap-3">
        <dt class="w-16 shrink-0 text-muted-foreground">
          {{ label }}
        </dt>
        <dd class="min-w-0 flex-1 wrap-anywhere">
          {{ value }}
        </dd>
      </div>
    </dl>
    <div v-if="canDecide" class="mt-3 flex gap-2">
      <NButton size="small" class="flex-1" :loading="decidingAs === 'reject'" :disabled="Boolean(decidingAs)" @click="decide(false)">
        {{ t("approvalRequest.reject") }}
      </NButton>
      <NButton size="small" type="primary" class="flex-1" :loading="decidingAs === 'approve'" :disabled="Boolean(decidingAs)" @click="decide(true)">
        {{ t("approvalRequest.approve") }}
      </NButton>
    </div>
  </div>
</template>
