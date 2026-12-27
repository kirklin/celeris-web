import type { OrganizationSettings } from "@celeris/api/model";
import { fakeOrganizationSettings } from "../../data/organization/settings";

export default eventHandler(event => createLocalizedResponse<OrganizationSettings>(event, fakeOrganizationSettings));
