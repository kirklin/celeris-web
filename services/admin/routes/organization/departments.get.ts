import type { Department } from "@celeris/api/model";
import { fakeDepartments } from "../../data/organization/departments";

export default eventHandler(event => createLocalizedResponse<Department[]>(event, fakeDepartments));
