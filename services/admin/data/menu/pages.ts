import type { ServerPage } from "@celeris/api/model";

const dashboardPage: ServerPage = {
  path: "/dashboard",
  name: "DashboardRoot",
  redirect: "/dashboard/index",
  meta: {
    shouldHideSubMenuInMenu: true,
    icon: "ca:dashboard",
    activeIcon: "ca:dashboard-filled",
    title: "dashboard.title",
  },
  children: [
    {
      path: "index",
      name: "Dashboard",
      component: "dashboard/DashboardPage",
      meta: {
        title: "dashboard.title",
        icon: "ca:dashboard",
        activeIcon: "ca:dashboard-filled",
      },
    },
  ],
};

const permissionPage: ServerPage = {
  path: "/permission",
  name: "Permission",
  redirect: "/permission/back/page",
  meta: {
    title: "permission.title",
    icon: "ca:shield",
    activeIcon: "ca:shield-filled",
    orderNumber: 15,
  },
  children: [
    {
      path: "back",
      name: "PermissionBackend",
      meta: {
        title: "permission.backend",
      },
      children: [
        {
          path: "page",
          name: "PermissionBackendPage",
          component: "permission/BackendPage",
          meta: {
            title: "permission.pageAccess",
          },
        },
        {
          path: "button-permission",
          name: "PermissionBackendButton",
          component: "permission/BackendButtonPage",
          meta: {
            title: "permission.buttonAccess",
          },
        },
      ],
    },
  ],
};

// The pages every user may open, by user ID
// 每个用户可以访问的页面，按用户 id 列出
export const fakePages: Record<string, ServerPage[]> = {
  1: [dashboardPage, permissionPage],
  2: [permissionPage],
};
