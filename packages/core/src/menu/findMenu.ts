import type { MenuItem } from "./types";
import { findFirstNodePath } from "../utils/tree";
import { matchPath } from "./matchPath";

/**
 * A page that can be opened from the search, together with the menus it is in
 * 可以通过搜索打开的页面，以及它所在的各级菜单
 */
export interface FlatMenuItem extends Omit<MenuItem, "children"> {
  /**
   * Titles of the menus above it, the outermost first
   * 上级菜单的标题，最外层的排在最前
   */
  parentTitles: string[];
}

/**
 * The item that leads to a path and everything above it, the outermost first. Empty when the menu does not contain it.
 * 通往某个路径的菜单项及其所有上级，最外层的排在最前。菜单中不包含该路径时返回空数组。
 */
export function findMenuPath(menus: MenuItem[], path: string): MenuItem[] {
  return findFirstNodePath(menus, menu => !menu.children && matchPath(menu.path, path))
    ?? findFirstNodePath(menus, menu => matchPath(menu.path, path))
    ?? [];
}

/**
 * Turn the menu into a flat list of the pages in it, for searching
 * 将菜单转换为页面的扁平列表，用于搜索
 */
export function flattenMenu(menus: readonly MenuItem[], parentTitles: string[] = []): FlatMenuItem[] {
  return menus.flatMap(({ children, ...menu }) =>
    children?.length
      ? flattenMenu(children, [...parentTitles, menu.title])
      : [{ ...menu, parentTitles }],
  );
}
