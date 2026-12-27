import type { ServerPage } from "@celeris/api/model";

const GALLERY_PATH = "/examples/index";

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

/**
 * The examples, including the one page that only a single role may open
 * 示例页面，其中包含仅对某个角色开放的页面
 */
function createExamplesPage(rolePage: ServerPage): ServerPage {
  return {
    path: "/examples",
    name: "ExamplesRoot",
    redirect: GALLERY_PATH,
    meta: {
      shouldHideSubMenuInMenu: true,
      icon: "ca:code",
      activeIcon: "ca:code-filled",
      title: "examples.title",
      orderNumber: 15,
    },
    children: [
      {
        path: "index",
        name: "Examples",
        component: "examples/GalleryPage",
        meta: {
          title: "examples.title",
        },
      },
      createExamplePage("table", "ExampleTable", "examples/TablePage"),
      createExamplePage("palette", "ExamplePalette", "examples/PalettePage"),
      createExamplePage("icon", "ExampleIcon", "examples/IconPage"),
      createExamplePage("directive", "ExampleDirective", "examples/DirectivePage"),
      createExamplePage("result", "ExampleResult", "examples/ResultPage"),
      createExamplePage("permission", "ExamplePermission", "examples/PermissionPage"),
      rolePage,
    ],
  };
}

function createExamplePage(path: string, name: string, component: string, title = `examples.${path}.title`): ServerPage {
  return {
    path,
    name,
    component,
    meta: {
      title,
      currentActiveMenu: GALLERY_PATH,
    },
  };
}

const adminOnlyPage = createExamplePage("permission/admin", "ExampleAdminOnly", "examples/RoleOnlyPage", "examples.permission.adminPage");
const userOnlyPage = createExamplePage("permission/user", "ExampleUserOnly", "examples/RoleOnlyPage", "examples.permission.userPage");

// The pages every user may open, by user ID
// 每个用户可以访问的页面，按用户 id 列出
export const fakePages: Record<string, ServerPage[]> = {
  1: [dashboardPage, createExamplesPage(adminOnlyPage)],
  2: [createExamplesPage(userOnlyPage)],
};
