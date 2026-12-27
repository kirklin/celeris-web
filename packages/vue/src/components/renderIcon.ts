import type { VNode } from "vue";
import { h } from "vue";
import CAIcon from "./CAIcon.vue";

/**
 * Naive UI takes icons as render functions, in menus and dropdowns for example
 * Naive UI 的菜单、下拉菜单等组件需要以渲染函数的形式传入图标
 */
export function renderIcon(icon: string | undefined): (() => VNode) | undefined {
  return icon ? () => h(CAIcon, { icon }) : undefined;
}
