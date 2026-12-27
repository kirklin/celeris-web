import type { AppPage } from "~/shared/pages";
import { GITHUB_URL, VITE_DOCS_CN_URL, VITE_DOCS_URL } from "./links";

const pages: AppPage[] = [
  {
    path: "/components",
    name: "ComponentsRoot",
    redirect: "/components/headlessTable/basic",
    meta: {
      title: "examples.table.title",
      icon: "icon-[ca--table]",
      activeIcon: "icon-[ca--table-filled]",
    },
    children: [
      {
        path: "headlessTable/basic",
        name: "HeadlessTableBasic",
        component: () => import("./pages/TablePage.vue"),
        meta: {
          title: "examples.table.basic",
        },
      },
      {
        path: "headlessTable/pagination",
        name: "HeadlessTablePagination",
        component: () => import("./pages/TablePaginationPage.vue"),
        meta: {
          title: "examples.table.pagination",
        },
      },
    ],
  },
  {
    path: "/design",
    name: "DesignRoot",
    redirect: "/design/palette",
    meta: {
      title: "examples.palette.title",
      icon: "icon-[ca--palette]",
      activeIcon: "icon-[ca--palette-filled]",
      shouldHideSubMenuInMenu: true,
    },
    children: [
      {
        path: "palette",
        name: "DesignPalette",
        component: () => import("./pages/PalettePage.vue"),
        meta: {
          title: "examples.palette.title",
          icon: "icon-[ca--palette]",
          activeIcon: "icon-[ca--palette-filled]",
        },
      },
    ],
  },
  {
    path: "/directive",
    name: "DirectivesRoot",
    redirect: "/directive/copy",
    meta: {
      title: "examples.directive.title",
      icon: "icon-[ca--code]",
      activeIcon: "icon-[ca--code-filled]",
    },
    children: [
      {
        path: "copy",
        name: "DirectivesCopy",
        component: () => import("./pages/CopyPage.vue"),
        meta: {
          title: "examples.directive.copy",
        },
      },
      {
        path: "ripple",
        name: "DirectivesRipple",
        component: () => import("./pages/RipplePage.vue"),
        meta: {
          title: "examples.directive.ripple",
        },
      },
    ],
  },
  {
    path: "/result",
    name: "ResultRoot",
    redirect: "/result/success",
    meta: {
      title: "examples.result.title",
      icon: "icon-[ca--success]",
      activeIcon: "icon-[ca--success-filled]",
    },
    children: [
      {
        path: "success",
        name: "ResultSuccess",
        component: () => import("./pages/SuccessPage.vue"),
        meta: {
          title: "examples.result.success",
        },
      },
      {
        path: "fail",
        name: "ResultFail",
        component: () => import("./pages/FailPage.vue"),
        meta: {
          title: "examples.result.fail",
        },
      },
    ],
  },
  {
    path: "/frame",
    name: "Frame",
    redirect: "/frame/vite",
    meta: {
      title: "examples.frame.title",
      icon: "icon-[ca--globe]",
      activeIcon: "icon-[ca--globe-filled]",
    },
    children: [
      {
        path: "vite",
        name: "Vite",
        meta: {
          title: "examples.frame.viteEmbedded",
          // Shown inside the app
          // 在应用内显示
          iframeLink: VITE_DOCS_CN_URL,
        },
      },
      {
        path: "vite-external",
        name: "ViteExternal",
        meta: {
          title: "examples.frame.viteExternal",
          // Opened in a new browser tab
          // 在浏览器新标签页中打开
          externalLink: VITE_DOCS_URL,
        },
      },
      {
        path: "github-external",
        name: "GitHubExternal",
        meta: {
          title: "examples.frame.githubExternal",
          externalLink: GITHUB_URL,
        },
      },
    ],
  },
];

export default pages;
