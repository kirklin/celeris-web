import type { Member } from "@celeris/api/model";
import { fakeMembers } from "../../data/organization/members";

export default eventHandler(event => createLocalizedResponse<Member[]>(event, fakeMembers));
