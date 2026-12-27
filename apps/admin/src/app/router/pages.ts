import type { MenuItem } from "@celeris/core/menu";
import type { AppPage } from "~/shared/pages";

/**
 * Every page of the app, as each feature lists them in its `routes.ts`
 * 应用的所有页面，由各功能在 `routes.ts` 中列出
 */
export const featurePages: AppPage[] = Object.values(
  import.meta.glob<AppPage[]>("../../features/*/routes.ts", { eager: true, import: "default" }),
).flat();

/**
 * The menu for the role mode, the only one where it is written by hand.
 * Items that lead to a page the user may not open are left out.
 * 角色权限模式下的菜单，只有该模式需要手动编写。指向无权访问页面的菜单项会自动去掉。
 */
export const staticMenus: MenuItem[] = [
  {
    path: "/dashboard",
    title: "dashboard.title",
    icon: "icon-[ca--dashboard]",
    activeIcon: "icon-[ca--dashboard-filled]",
    orderNumber: 1,
  },
  {
    path: "/permission/frontend",
    title: "permission.title",
    icon: "icon-[ca--shield]",
    activeIcon: "icon-[ca--shield-filled]",
    orderNumber: 2,
  },
];
