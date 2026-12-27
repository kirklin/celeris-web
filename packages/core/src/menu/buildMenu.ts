import type { MenuItem, PageNode } from "./types";
import { isHttpUrl } from "../utils/url";

/**
 * Build the menu from the list of pages: hidden pages are left out, paths are completed and items are sorted
 * 根据页面列表生成菜单：去掉隐藏的页面，补全路径，并进行排序
 */
export function buildMenu(pages: readonly PageNode[], parentPath = ""): MenuItem[] {
  const menus = pages
    // A page the server sent is wrapped in a layout, the page itself is what the menu shows
    // 后端返回的页面外层包了一层布局，菜单中显示的是页面本身
    .map(page => page.meta?.shouldShallowMenu ? page.children?.[0] ?? page : page)
    .filter(page => page.meta && !page.meta.shouldHideInMenu)
    .map(page => createMenuItem(page, parentPath));
  return sortMenu(menus);
}

function createMenuItem(page: PageNode, parentPath: string): MenuItem {
  const { meta, redirect } = page;
  const path = joinPath(parentPath, page.path);
  const item: MenuItem = { path, title: meta!.title, icon: meta!.icon, activeIcon: meta!.activeIcon, orderNumber: meta!.orderNumber };

  if (meta!.shouldHideSubMenuInMenu) {
    // Without a submenu the item stands for the page it leads to, so that it can be highlighted there
    // 没有子菜单时，菜单项直接代表它跳转到的页面，以便在该页面高亮
    return { ...item, path: typeof redirect === "string" ? redirect : path };
  }
  const children = buildMenu(page.children ?? [], meta!.shouldHidePathForChildrenRouter ? parentPath : path);
  return children.length ? { ...item, children } : item;
}

/**
 * Sort the items of one level by `orderNumber`. Items without a number count as 0 and keep their order.
 * 按 `orderNumber` 对同一级菜单排序。没有排序号的按 0 处理，并保持原有顺序。
 */
export function sortMenu(menus: readonly MenuItem[]): MenuItem[] {
  return [...menus].sort((a, b) => (a.orderNumber ?? 0) - (b.orderNumber ?? 0));
}

/**
 * Complete a path with the one of its parent. Paths that start with a slash and other sites are already complete.
 * 用父级路径补全路径。以斜杠开头的路径和其他网站的地址已经是完整的。
 */
export function joinPath(parentPath: string, path: string): string {
  if (path.startsWith("/") || isHttpUrl(path)) {
    return path;
  }
  return `${parentPath.replace(/\/$/, "")}/${path}`.replace(/(?<=.)\/$/, "");
}
