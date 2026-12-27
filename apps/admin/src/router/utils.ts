import type { RouteLocationNormalized, RouteLocationRaw } from "vue-router";
import { PageConstants } from "@celeris/constants";
import { PAGE_NOT_FOUND_NAME } from "~/router/constant";

/**
 * The login page, remembering where to go back to afterwards
 * 登录页地址，并记住登录后要返回的页面
 */
export function createLoginLocation(redirect?: string): RouteLocationRaw {
  const shouldKeepRedirect = redirect && redirect !== "/" && !redirect.startsWith(PageConstants.BASE_LOGIN);
  return { path: PageConstants.BASE_LOGIN, query: shouldKeepRedirect ? { redirect } : undefined, replace: true };
}

export function getLoginRedirect({ query }: Pick<RouteLocationNormalized, "query">): string | undefined {
  const { redirect } = query;
  return typeof redirect === "string" && redirect.startsWith("/") ? redirect : undefined;
}

/**
 * The matched record is the unnamed child, only its parent carries the name
 * 实际匹配到的是没有名称的子路由，名称只在父级上
 */
export function isPageNotFound({ matched }: Pick<RouteLocationNormalized, "matched">): boolean {
  return matched.some(({ name }) => name === PAGE_NOT_FOUND_NAME);
}
