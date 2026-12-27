import type { PageNode } from "@celeris/core/menu";
import type { Component } from "vue";

/**
 * A page of the app. Every feature lists its pages in `routes.ts`, the menu and the routes are built from them.
 * 应用中的页面。每个功能在 `routes.ts` 中列出自己的页面，菜单和路由都由此生成。
 */
export interface AppPage extends PageNode {
  name?: string;
  redirect?: string;
  /**
   * How to load the page. The server sends a name instead, such as `dashboard/DashboardPage`. Groups of pages have none.
   * 加载页面的方法。后端返回的是名称，例如 `dashboard/DashboardPage`。页面分组不需要填写。
   */
  component?: string | (() => Promise<{ default: Component }>);
  children?: AppPage[];
}
