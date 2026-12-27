<script setup lang="ts">
import type { ApprovalStep } from "@celeris/api/model";
import { useApprovalStore } from "~/stores/approval";
import { useOrganizationStore } from "~/stores/organization";

const { requestId } = defineProps<{
  requestId: string;
}>();

const emit = defineEmits<{
  decided: [];
}>();

const { t } = useI18n();
const message = useMessage();
const dialog = useDialog();
const approvalStore = useApprovalStore();
const organizationStore = useOrganizationStore();
const { formatRelative } = useFormatTime();

const request = computed(() => approvalStore.getRequest(requestId));
const title = computed(() => request.value && t("approvalRequest.title", {
  name: organizationStore.getMemberName(request.value.applicantId),
  form: approvalStore.getForm(request.value.formId)?.name,
}));
const canDecide = computed(() => Boolean(request.value && approvalStore.isWaitingForMe(request.value)));
const canWithdraw = computed(() => request.value?.status === "pending" && request.value.applicantId === organizationStore.currentMember?.id);

const comment = ref("");
const decidingAs = ref<"approve" | "reject">();

const STEP_ICONS: Record<ApprovalStep["status"], string> = {
  approved: "icon-[ca--success-filled] text-success",
  rejected: "icon-[ca--error-filled] text-error",
  pending: "icon-[ca--clock] text-warning",
  waiting: "icon-[ca--more] text-subtle-foreground",
};

async function decide(isApproved: boolean) {
  decidingAs.value = isApproved ? "approve" : "reject";
  try {
    await approvalStore.decide({ requestId, isApproved, comment: comment.value.trim() });
    message.success(t(`approvalRequest.${isApproved ? "approved" : "rejected"}`));
    emit("decided");
  } finally {
    decidingAs.value = undefined;
  }
}

function confirmWithdraw() {
  dialog.warning({
    title: t("approval.withdrawTitle"),
    showIcon: false,
    content: t("approval.withdrawHint"),
    positiveText: t("approval.withdraw"),
    negativeText: t("common.cancel"),
    onPositiveClick: () => approvalStore.withdraw(requestId),
  });
}
</script>

<template>
  <NDrawerContent v-if="request" :title="title" closable>
    <div class="mb-4 flex items-center gap-4 text-sm">
      <ApprovalStatusText :status="request.status" />
      <span class="text-muted-foreground">{{ request.id }}</span>
      <span class="text-muted-foreground">{{ formatRelative(request.createdAt) }}</span>
    </div>
    <InfoList :items="request.items" />

    <h3 class="mt-6 mb-3 font-medium">
      {{ t("approval.progress") }}
    </h3>
    <ol>
      <li v-for="(step, index) in request.steps" :key="step.memberId" class="relative flex gap-3 pb-5 last:pb-0">
        <!-- The line to the next person. 连接下一位审批人的线 -->
        <span v-if="index < request.steps.length - 1" class="absolute top-10 bottom-1 left-4 w-px bg-border" />
        <NameAvatar :name="organizationStore.getMemberName(step.memberId)" />
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <span class="truncate">{{ organizationStore.getMemberName(step.memberId) }}</span>
            <span class="shrink-0 text-base" :class="STEP_ICONS[step.status]" aria-hidden="true" />
            <span v-if="step.decidedAt" class="ml-auto shrink-0 text-sm text-muted-foreground">{{ formatRelative(step.decidedAt) }}</span>
          </div>
          <p class="text-sm text-muted-foreground">
            {{ t(`approval.steps.${step.status}`) }}
          </p>
          <p v-if="step.comment" class="mt-1.5 rounded-lg bg-sunken px-3 py-2 wrap-anywhere">
            {{ step.comment }}
          </p>
        </div>
      </li>
    </ol>

    <template v-if="canDecide || canWithdraw" #footer>
      <div v-if="canDecide" class="flex w-full flex-col gap-3">
        <NInput v-model:value="comment" :placeholder="t('approval.commentPlaceholder')" :maxlength="200" />
        <div class="flex gap-3">
          <NButton class="flex-1" :loading="decidingAs === 'reject'" :disabled="Boolean(decidingAs)" @click="decide(false)">
            {{ t("approvalRequest.reject") }}
          </NButton>
          <NButton type="primary" class="flex-1" :loading="decidingAs === 'approve'" :disabled="Boolean(decidingAs)" @click="decide(true)">
            {{ t("approvalRequest.approve") }}
          </NButton>
        </div>
      </div>
      <NButton v-else class="w-full" @click="confirmWithdraw">
        {{ t("approval.withdraw") }}
      </NButton>
    </template>
  </NDrawerContent>
</template>
