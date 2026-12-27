import type { OrganizationSettings } from "@celeris/api/model";

export default eventHandler(async event => createSuccessResponse(await readBody<Partial<OrganizationSettings>>(event)));
