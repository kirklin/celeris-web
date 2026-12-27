import type { ApprovalRequest, ApprovalSubmission } from "@celeris/api/model";
import { fakeApprovalForms } from "../../data/approval/forms";

export default eventHandler(async (event) => {
  const submission = await readBody<ApprovalSubmission>(event);
  const { approverIds } = fakeApprovalForms.find(({ id }) => id === submission.formId)!;
  return createLocalizedResponse<ApprovalRequest>(event, {
    ...submission,
    id: `AP-${Math.floor(1100 + Math.random() * 8900)}`,
    status: "pending",
    createdAt: Date.now(),
    steps: approverIds.map((memberId, index) => ({ memberId, status: index ? "waiting" : "pending" })),
  });
});
