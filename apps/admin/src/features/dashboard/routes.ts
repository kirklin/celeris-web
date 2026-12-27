import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/dashboard",
    name: "DashboardRoot",
    redirect: "/dashboard/index",
    meta: {
      title: "dashboard.title",
      icon: "icon-[tabler--layout-dashboard]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -9000,
    },
    children: [
      {
        path: "index",
        name: "Dashboard",
        component: () => import("./pages/DashboardPage.vue"),
        meta: {
          title: "dashboard.title",
          icon: "icon-[tabler--layout-dashboard]",
        },
      },
    ],
  },
];

export default pages;
