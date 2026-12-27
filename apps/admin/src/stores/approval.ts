import type { ApprovalDecision, ApprovalRequest, ApprovalSubmission } from "@celeris/api/model";
import { defineStore } from "pinia";
import { api } from "~/shared/api";
import { useUserStore } from "~/stores/user";
import { useSharedQuery } from "~/stores/useSharedQuery";

/**
 * Requests for approval. The workplace counts them, and messages show them as cards
 * 审批申请。工作台会显示数量，消息中会以卡片展示
 */
export const useApprovalStore = defineStore("APPROVAL_STORE", () => {
  const userStore = useUserStore();
  const formsQuery = useSharedQuery(api.queries.approvalForms());
  const requestsQuery = useSharedQuery(api.queries.approvalRequests());

  const forms = computed(() => formsQuery.data.value ?? []);
  const requests = computed(() => requestsQuery.data.value ?? []);
  const userId = computed(() => userStore.userInfo?.id ?? "");

  const waitingForMe = computed(() => requests.value.filter(isWaitingForMe));
  const decidedByMe = computed(() => requests.value.filter(({ steps }) =>
    steps.some(({ memberId, status }) => memberId === userId.value && (status === "approved" || status === "rejected"))));
  const createdByMe = computed(() => requests.value.filter(({ applicantId }) => applicantId === userId.value));

  function getForm(id: string) {
    return forms.value.find(form => form.id === id);
  }

  function getRequest(id?: string) {
    return requests.value.find(request => request.id === id);
  }

  function isWaitingForMe({ status, steps }: ApprovalRequest): boolean {
    return status === "pending" && steps.some(step => step.status === "pending" && step.memberId === userId.value);
  }

  async function submit(submission: Omit<ApprovalSubmission, "applicantId">): Promise<void> {
    const request = await api.submitApproval({ ...submission, applicantId: userId.value });
    requestsQuery.update(current => [request, ...current]);
  }

  async function decide(decision: ApprovalDecision): Promise<void> {
    await api.decideApproval(decision);
    requestsQuery.update(current => current.map(request => request.id === decision.requestId ? applyDecision(request, decision) : request));
  }

  function withdraw(id: string): void {
    requestsQuery.update(current => current.map(request => request.id === id ? { ...request, status: "withdrawn" } : request));
  }

  return { forms, requests, isPending: requestsQuery.isPending, waitingForMe, decidedByMe, createdByMe, getForm, getRequest, isWaitingForMe, submit, decide, withdraw };
});

/**
 * Finish the current step. A request is approved with its last step, and rejected with any of them.
 * 完成当前步骤。最后一步同意后申请通过，任意一步拒绝则申请被拒绝。
 */
export function applyDecision(request: ApprovalRequest, { isApproved, comment }: ApprovalDecision, now = Date.now()): ApprovalRequest {
  const currentIndex = request.steps.findIndex(({ status }) => status === "pending");
  const isLast = currentIndex === request.steps.length - 1;
  return {
    ...request,
    status: isApproved ? (isLast ? "approved" : "pending") : "rejected",
    steps: request.steps.map((step, index) => {
      if (index === currentIndex) {
        return { ...step, status: isApproved ? "approved" : "rejected", decidedAt: now, comment: comment || undefined };
      }
      return isApproved && index === currentIndex + 1 ? { ...step, status: "pending" } : step;
    }),
  };
}
