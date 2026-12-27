import type { Group } from "@celeris/api/model";
import { fakeGroups } from "../../data/organization/groups";

export default eventHandler(event => createLocalizedResponse<Group[]>(event, fakeGroups));
