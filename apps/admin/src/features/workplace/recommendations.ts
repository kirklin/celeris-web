import type { Component } from "vue";
import type { WorkplaceApp } from "./apps";
import ApprovalIllustration from "~/shared/illustrations/ApprovalIllustration.vue";
import DashboardIllustration from "~/shared/illustrations/DashboardIllustration.vue";
import GroupIllustration from "~/shared/illustrations/GroupIllustration.vue";
import SummaryIllustration from "~/shared/illustrations/SummaryIllustration.vue";
import { createFormLink } from "./apps";

export interface Recommendation {
  /**
   * Also the key of its texts in the locales
   * 同时也是语言文件中文案的键名
   */
  id: string;
  illustration: Component;
  to: WorkplaceApp["to"];
}

/**
 * Things to get done, where the apps below are only places to go
 * 可以直接开始的事项，下方的应用列表则只是入口
 */
export const recommendations: Recommendation[] = [
  { id: "summary", illustration: SummaryIllustration, to: { name: "Chat", state: createEntryState({ skill: "summary" }) } },
  { id: "expense", illustration: ApprovalIllustration, to: createFormLink("expense") },
  { id: "discussion", illustration: GroupIllustration, to: { name: "Groups" } },
  { id: "report", illustration: DashboardIllustration, to: { name: "Dashboard" } },
];
