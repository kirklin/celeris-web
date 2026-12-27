import type { MenuItem, PageNode } from "../menu/types";
import type { PermissionMode } from "./constants";
import { buildMenu, joinPath, sortMenu } from "../menu/buildMenu";
import { matchPath } from "../menu/matchPath";
import { isHttpUrl } from "../utils/url";
import { PermissionModeConstants } from "./constants";

interface AccessOptions<T extends PageNode> {
  /**
   * The permission mode of the app
   * 应用的权限模式
   */
  mode: PermissionMode;
  /**
   * Every page of the app, or the ones the server sent in the backend mode
   * 应用的所有页面；后端模式下为后端返回的页面
   */
  pages: readonly T[];
  /**
   * Roles of the current user
   * 当前用户的角色
   */
  roles: readonly string[];
  /**
   * The menu written by hand, only used by the role mode
   * 手动编写的菜单，仅用于角色模式
   */
  menus?: readonly MenuItem[];
}

/**
 * Work out which pages the user may open and what the menu shows
 * 计算用户可以打开哪些页面，以及菜单中显示哪些内容
 */
export function resolveAccess<T extends PageNode>({ mode, pages, roles, menus = [] }: AccessOptions<T>): { pages: T[]; menus: MenuItem[] } {
  // The server has already filtered its pages
  // 后端返回的页面已经过滤
  const allowedPages = mode === PermissionModeConstants.BACKEND ? [...pages] : filterPagesByRole(pages, roles);

  return {
    pages: removeMenuOnlyPages(allowedPages),
    menus: mode === PermissionModeConstants.ROLE ? filterMenuByPages(menus, allowedPages) : buildMenu(allowedPages),
  };
}

/**
 * Keep the pages the roles may open. What is inside a page that is not allowed is not allowed either.
 * 保留角色可以打开的页面。页面不可访问时，其下的所有页面同样不可访问。
 */
export function filterPagesByRole<T extends PageNode>(pages: readonly T[], roles: readonly string[]): T[] {
  return filterPages(pages, ({ meta }) => !meta?.allowedRoles || meta.allowedRoles.some(role => roles.includes(role)));
}

/**
 * Leave out the pages that only exist in the menu, they have no route
 * 去掉只存在于菜单中的页面，它们没有对应的路由
 */
function removeMenuOnlyPages<T extends PageNode>(pages: readonly T[]): T[] {
  return filterPages(pages, ({ meta }) => !meta?.shouldIgnoreRoute);
}

/**
 * Filter a tree of pages from the top. A page that loses all of its children has nothing left to show and goes too.
 * 自上而下过滤页面树。子页面全部被去掉的页面没有内容可显示，因此一并去掉。
 */
function filterPages<T extends PageNode>(pages: readonly T[], predicate: (page: PageNode) => boolean): T[] {
  return pages.filter(predicate).flatMap((page) => {
    if (!page.children?.length) {
      return [page];
    }
    const children = filterPages(page.children, predicate);
    return children.length ? [{ ...page, children }] : [];
  });
}

/**
 * Keep the menu items that lead to a page the user may open
 * 保留指向可访问页面的菜单项
 */
function filterMenuByPages(menus: readonly MenuItem[], pages: readonly PageNode[]): MenuItem[] {
  const paths = getPagePaths(pages);

  function filterLevel(items: readonly MenuItem[]): MenuItem[] {
    return sortMenu(items.flatMap((item) => {
      if (item.children?.length) {
        const children = filterLevel(item.children);
        return children.length ? [{ ...item, children }] : [];
      }
      return isHttpUrl(item.path) || paths.some(path => matchPath(path, item.path)) ? [item] : [];
    }));
  }

  return filterLevel(menus);
}

/**
 * The complete path of every page
 * 所有页面的完整路径
 */
function getPagePaths(pages: readonly PageNode[], parentPath = ""): string[] {
  return pages.flatMap((page) => {
    const path = joinPath(parentPath, page.path);
    return [path, ...getPagePaths(page.children ?? [], path)];
  });
}
