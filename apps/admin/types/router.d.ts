import type { PageMeta } from "@celeris/core/menu";
import "vue-router";

declare module "vue-router" {
  // The 404 page and the layout have no title, so nothing is required here
  // 404 页面和布局没有标题，因此所有字段均为可选
  interface RouteMeta extends Partial<PageMeta> {}
}
