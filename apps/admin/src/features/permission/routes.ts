import type { AppPage } from "~/shared/pages";
import { RoleConstants } from "@celeris/api/model";

const pages: AppPage[] = [
  {
    path: "/permission",
    name: "PermissionRoot",
    redirect: "/permission/frontend/page",
    meta: {
      title: "permission.title",
      icon: "icon-[ca--shield]",
      activeIcon: "icon-[ca--shield-filled]",
      orderNumber: 15,
    },
    children: [
      {
        path: "frontend",
        name: "PermissionFrontend",
        redirect: "/permission/frontend/page",
        meta: {
          title: "permission.frontend",
        },
        children: [
          {
            path: "page",
            name: "PermissionFrontendPage",
            component: () => import("./pages/FrontendPage.vue"),
            meta: {
              title: "permission.pageAccess",
            },
          },
          {
            path: "button-permission",
            name: "PermissionFrontendButton",
            component: () => import("./pages/FrontendButtonPage.vue"),
            meta: {
              title: "permission.buttonAccess",
            },
          },
          {
            path: "auth-pageA",
            name: "PermissionFrontendPageA",
            component: () => import("./pages/AdminOnlyPage.vue"),
            meta: {
              title: "permission.adminPage",
              allowedRoles: [RoleConstants.ADMIN],
            },
          },
          {
            path: "auth-pageB",
            name: "PermissionFrontendPageB",
            component: () => import("./pages/UserOnlyPage.vue"),
            meta: {
              title: "permission.userPage",
              allowedRoles: [RoleConstants.USER],
            },
          },
        ],
      },
      {
        path: "back",
        name: "PermissionBackend",
        redirect: "/permission/back/page",
        meta: {
          title: "permission.backend",
        },
        children: [
          {
            path: "page",
            name: "PermissionBackendPage",
            component: () => import("./pages/BackendPage.vue"),
            meta: {
              title: "permission.pageAccess",
            },
          },
          {
            path: "button-permission",
            name: "PermissionBackendButton",
            component: () => import("./pages/BackendButtonPage.vue"),
            meta: {
              title: "permission.buttonAccess",
            },
          },
        ],
      },
    ],
  },
];

export default pages;
