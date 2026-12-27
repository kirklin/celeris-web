import type { AppPage } from "~/shared/pages";
import { RoleConstants } from "@celeris/api/model";
import { GITHUB_URL, VITE_DOCS_URL } from "./links";

const GALLERY_PATH = "/examples/index";

// The menu has a single item for all of them, which stays highlighted while an example is open
// 菜单中只有一项，打开任意示例时都保持高亮
const pages: AppPage[] = [
  {
    path: "/examples",
    name: "ExamplesRoot",
    redirect: GALLERY_PATH,
    meta: {
      title: "examples.title",
      icon: "icon-[ca--code]",
      activeIcon: "icon-[ca--code-filled]",
      shouldHideSubMenuInMenu: true,
    },
    children: [
      {
        path: "index",
        name: "Examples",
        component: () => import("./pages/GalleryPage.vue"),
        meta: {
          title: "examples.title",
        },
      },
      {
        path: "table",
        name: "ExampleTable",
        component: () => import("./pages/TablePage.vue"),
        meta: {
          title: "examples.table.title",
          currentActiveMenu: GALLERY_PATH,
        },
      },
      {
        path: "palette",
        name: "ExamplePalette",
        component: () => import("./pages/PalettePage.vue"),
        meta: {
          title: "examples.palette.title",
          currentActiveMenu: GALLERY_PATH,
        },
      },
      {
        path: "icon",
        name: "ExampleIcon",
        component: () => import("./pages/IconPage.vue"),
        meta: {
          title: "examples.icon.title",
          currentActiveMenu: GALLERY_PATH,
        },
      },
      {
        path: "directive",
        name: "ExampleDirective",
        component: () => import("./pages/DirectivePage.vue"),
        meta: {
          title: "examples.directive.title",
          currentActiveMenu: GALLERY_PATH,
        },
      },
      {
        path: "result",
        name: "ExampleResult",
        component: () => import("./pages/ResultPage.vue"),
        meta: {
          title: "examples.result.title",
          currentActiveMenu: GALLERY_PATH,
        },
      },
      {
        path: "permission",
        name: "ExamplePermission",
        component: () => import("./pages/PermissionPage.vue"),
        meta: {
          title: "examples.permission.title",
          currentActiveMenu: GALLERY_PATH,
        },
      },
      {
        path: "permission/admin",
        name: "ExampleAdminOnly",
        component: () => import("./pages/RoleOnlyPage.vue"),
        meta: {
          title: "examples.permission.adminPage",
          currentActiveMenu: GALLERY_PATH,
          allowedRoles: [RoleConstants.ADMIN],
        },
      },
      {
        path: "permission/user",
        name: "ExampleUserOnly",
        component: () => import("./pages/RoleOnlyPage.vue"),
        meta: {
          title: "examples.permission.userPage",
          currentActiveMenu: GALLERY_PATH,
          allowedRoles: [RoleConstants.USER],
        },
      },
      {
        path: "embedded",
        name: "ExampleEmbedded",
        meta: {
          title: "examples.embedded.title",
          currentActiveMenu: GALLERY_PATH,
          // Shown inside the app
          // 在应用内显示
          iframeLink: VITE_DOCS_URL,
        },
      },
      {
        path: "external",
        name: "ExampleExternal",
        meta: {
          title: "examples.external.title",
          // Opened in a new browser tab
          // 在浏览器新标签页中打开
          externalLink: GITHUB_URL,
        },
      },
    ],
  },
];

export default pages;
