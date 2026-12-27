import type { ApprovalRequest } from "@celeris/api/model";
import { createFakeApprovalRequests } from "../../data/approval/requests";

export default eventHandler(event => createLocalizedResponse<ApprovalRequest[]>(event, createFakeApprovalRequests()));
