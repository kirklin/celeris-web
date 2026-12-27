import type { WorkplaceOverview } from "@celeris/api/model";
import { createFakeWorkplace } from "../../data/workplace/overview";

export default eventHandler(event => createLocalizedResponse<WorkplaceOverview>(event, createFakeWorkplace()));
