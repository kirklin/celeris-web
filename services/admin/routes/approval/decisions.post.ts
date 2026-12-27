import type { ApprovalDecision } from "@celeris/api/model";

export default eventHandler(async event => createSuccessResponse(await readBody<ApprovalDecision>(event)));
