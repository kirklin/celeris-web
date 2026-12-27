import type { AppPage } from "~/shared/pages";
import { RoleConstants } from "@celeris/api/model";

const pages: AppPage[] = [
  {
    path: "/organization",
    name: "OrganizationRoot",
    redirect: "/organization/index",
    meta: {
      title: "organization.title",
      icon: "icon-[ca--building]",
      activeIcon: "icon-[ca--building-filled]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -8900,
      allowedRoles: [RoleConstants.ADMIN],
    },
    children: [
      {
        path: "index",
        name: "Organization",
        component: () => import("./pages/OrganizationPage.vue"),
        meta: {
          title: "organization.title",
          icon: "icon-[ca--building]",
          activeIcon: "icon-[ca--building-filled]",
        },
      },
    ],
  },
];

export default pages;
