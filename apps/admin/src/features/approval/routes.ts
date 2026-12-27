import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/approval",
    name: "ApprovalRoot",
    redirect: "/approval/index",
    meta: {
      title: "approval.title",
      icon: "icon-[ca--approval]",
      activeIcon: "icon-[ca--approval-filled]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -9700,
    },
    children: [
      {
        path: "index",
        name: "Approval",
        component: () => import("./pages/ApprovalPage.vue"),
        meta: {
          title: "approval.title",
          icon: "icon-[ca--approval]",
          activeIcon: "icon-[ca--approval-filled]",
        },
      },
    ],
  },
];

export default pages;
