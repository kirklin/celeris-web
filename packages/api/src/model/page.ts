import type { PageMeta } from "@celeris/core/menu";

/**
 * A page as the server describes it, used by the backend permission mode
 * 服务器返回的页面描述，用于后端权限模式
 */
export interface ServerPage {
  path: string;
  name?: string;
  redirect?: string;
  /**
   * The page component, as `feature/File`. Groups of pages have none.
   * 页面组件，格式为 `功能目录/文件名`。页面分组不需要填写。
   * @example "dashboard/DashboardPage"
   */
  component?: string;
  meta: PageMeta;
  children?: ServerPage[];
}
