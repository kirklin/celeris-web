import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/dashboard",
    name: "DashboardRoot",
    redirect: "/dashboard/index",
    meta: {
      title: "dashboard.title",
      icon: "icon-[ca--dashboard]",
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
          icon: "icon-[ca--dashboard]",
        },
      },
    ],
  },
];

export default pages;
