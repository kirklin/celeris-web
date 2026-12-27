import type { PresetPrimaryColor } from "@celeris/theme";

export type AppCategory = "collaboration" | "personnel" | "finance" | "administration";
export const APP_CATEGORIES: AppCategory[] = ["collaboration", "personnel", "finance", "administration"];

export interface WorkplaceApp {
  /**
   * Also the key of its name and description in the locales
   * 同时也是语言文件中名称和说明的键名
   */
  id: string;
  icon: string;
  color: PresetPrimaryColor;
  category: AppCategory;
  to: { name: string; state?: ReturnType<typeof createEntryState> };
}

/**
 * Open the approval page with a form
 * 打开审批页面并显示指定表单
 */
export function createFormLink(form: string): WorkplaceApp["to"] {
  return { name: "Approval", state: createEntryState({ form }) };
}

/**
 * Everything the workplace offers, each one leads to a page of this app
 * 工作台中的全部应用，每一个都对应本系统中的页面
 */
export const workplaceApps: WorkplaceApp[] = [
  { id: "message", icon: "icon-[ca--chat]", color: "celerisBlue", category: "collaboration", to: { name: "Message" } },
  { id: "members", icon: "icon-[ca--contacts]", color: "purple", category: "collaboration", to: { name: "Members" } },
  { id: "groups", icon: "icon-[ca--users]", color: "orangered", category: "collaboration", to: { name: "Groups" } },
  { id: "assistant", icon: "icon-[ca--sparkle]", color: "magenta", category: "collaboration", to: { name: "Chat" } },
  { id: "approval", icon: "icon-[ca--approval]", color: "green", category: "administration", to: { name: "Approval" } },
  { id: "leave", icon: "icon-[ca--calendar]", color: "celerisBlue", category: "personnel", to: createFormLink("leave") },
  { id: "overtime", icon: "icon-[ca--clock]", color: "purple", category: "personnel", to: createFormLink("overtime") },
  { id: "trip", icon: "icon-[ca--briefcase]", color: "green", category: "personnel", to: createFormLink("trip") },
  { id: "recruitment", icon: "icon-[ca--user-plus]", color: "magenta", category: "personnel", to: createFormLink("recruitment") },
  { id: "expense", icon: "icon-[ca--receipt]", color: "green", category: "finance", to: createFormLink("expense") },
  { id: "payment", icon: "icon-[ca--money]", color: "celerisBlue", category: "finance", to: createFormLink("payment") },
  { id: "purchase", icon: "icon-[ca--cart]", color: "orangered", category: "finance", to: createFormLink("purchase") },
  { id: "contract", icon: "icon-[ca--file]", color: "purple", category: "finance", to: createFormLink("contract") },
  { id: "dashboard", icon: "icon-[ca--dashboard]", color: "celerisBlue", category: "administration", to: { name: "Dashboard" } },
  { id: "seal", icon: "icon-[ca--stamp]", color: "red", category: "administration", to: createFormLink("seal") },
  { id: "supplies", icon: "icon-[ca--box]", color: "orangered", category: "administration", to: createFormLink("supplies") },
  { id: "organization", icon: "icon-[ca--building]", color: "gray", category: "administration", to: { name: "Organization" } },
];
