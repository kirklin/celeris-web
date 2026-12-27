import type { RouteLocationRaw } from "vue-router";
import { createLoginRedirect } from "@celeris/core/session";
import { PageConstants } from "~/shared/constants";

/**
 * The login page, remembering where to go back to afterwards
 * 登录页地址，并记住登录后要返回的页面
 */
export function createLoginLocation(from?: string): RouteLocationRaw {
  const redirect = createLoginRedirect(from, PageConstants.BASE_LOGIN);
  return { path: PageConstants.BASE_LOGIN, query: redirect ? { redirect } : undefined, replace: true };
}
