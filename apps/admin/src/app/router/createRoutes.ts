import type { RouteRecordRaw } from "vue-router";
import type { AppPage } from "~/shared/pages";
import { joinPath } from "@celeris/core/menu";
import { field, logger } from "@kirklin/logger";

type PageLoader = Exclude<AppPage["component"], string | undefined>;

// The pages the server can name. Every match becomes a separate file in the build, so only pages are listed
// 后端可以通过名称引用的页面。每个匹配项都会单独打包成一个文件，因此只包含页面
const pageModules = import.meta.glob("../../features/*/pages/*.vue") as Record<string, PageLoader>;

const loadIframePage: PageLoader = () => import("~/app/pages/IframePage.vue");
const loadNotFoundPage: PageLoader = () => import("~/app/pages/NotFoundPage.vue");

/**
 * Turn the tree of pages into a flat list of routes. All of them share one layout, so switching pages never rebuilds it.
 * 将页面树转换为扁平的路由列表。所有页面共用同一个布局，切换页面时布局不会重新创建。
 */
export function createRoutes(pages: readonly AppPage[], parentPath = ""): RouteRecordRaw[] {
  return pages.flatMap((page) => {
    const path = joinPath(parentPath, page.path);
    const { name = path, meta } = page;
    const children = createRoutes(page.children ?? [], path);
    const component = resolveComponent(page);

    if (component) {
      return [{ path, name, meta, component } as RouteRecordRaw, ...children];
    }
    // A group has nothing to show by itself, so it opens one of its pages
    // 分组本身没有内容，因此打开其中的一个页面
    const redirect = page.redirect ?? children[0]?.path;
    return redirect ? [{ path, name, meta, redirect } as RouteRecordRaw, ...children] : children;
  });
}

function resolveComponent({ component, meta }: AppPage): PageLoader | undefined {
  if (typeof component === "string") {
    return findPageModule(component);
  }
  // External links are opened by a guard, the route only gives them an address
  // 外部链接由路由守卫打开，路由只用于提供地址
  return component ?? (meta?.iframeLink || meta?.externalLink ? loadIframePage : undefined);
}

/**
 * Find a page by the name the server uses, such as `dashboard/DashboardPage`
 * 根据后端使用的名称查找页面，例如 `dashboard/DashboardPage`
 */
function findPageModule(component: string): PageLoader {
  const [feature, file] = component.replace(/^\/|\.vue$/g, "").split("/");
  const page = pageModules[`../../features/${feature}/pages/${file}.vue`];
  if (!page) {
    logger.warn("The server named a page that does not exist. 后端返回的页面不存在", field("component", component));
  }
  return page ?? loadNotFoundPage;
}
