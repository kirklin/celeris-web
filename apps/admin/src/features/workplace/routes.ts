import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/workplace",
    name: "WorkplaceRoot",
    redirect: "/workplace/index",
    meta: {
      title: "workplace.title",
      icon: "icon-[ca--workplace]",
      activeIcon: "icon-[ca--workplace-filled]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -10000,
    },
    children: [
      {
        path: "index",
        name: "Workplace",
        component: () => import("./pages/WorkplacePage.vue"),
        meta: {
          title: "workplace.title",
          icon: "icon-[ca--workplace]",
          activeIcon: "icon-[ca--workplace-filled]",
        },
      },
    ],
  },
];

export default pages;
