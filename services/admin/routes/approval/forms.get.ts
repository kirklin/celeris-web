import type { ApprovalForm } from "@celeris/api/model";
import { fakeApprovalForms } from "../../data/approval/forms";

export default eventHandler(event => createLocalizedResponse<ApprovalForm[]>(event, fakeApprovalForms));
