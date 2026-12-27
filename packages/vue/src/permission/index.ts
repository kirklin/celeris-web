import type { App, Directive, InjectionKey } from "vue";
import { inject } from "vue";

export type PermissionCheck = (required?: string | string[]) => boolean;

const PERMISSION_KEY: InjectionKey<PermissionCheck> = Symbol("celeris permission");

/**
 * Tell the components and the `v-auth` directive how the app checks permissions.
 * The app owns the user, this package only asks.
 * 告诉组件和 `v-auth` 指令应用如何判断权限。用户信息由应用管理，本包只负责询问。
 */
export function setupPermission(app: App, hasPermission: PermissionCheck): void {
  app.provide(PERMISSION_KEY, hasPermission);
  app.directive("auth", createPermissionDirective(hasPermission));
}

export function usePermission(): PermissionCheck {
  const hasPermission = inject(PERMISSION_KEY);
  if (!hasPermission) {
    throw new Error("Call setupPermission(app, hasPermission) before using permissions.");
  }
  return hasPermission;
}

/**
 * Removes the element when the user has no permission. It is only checked once, use `<CAAuthority>` for roles that change.
 * 用户没有权限时移除元素。只在挂载时判断一次，角色会变化时请使用 `<CAAuthority>`。
 * @example v-auth="'admin'"
 */
function createPermissionDirective(hasPermission: PermissionCheck): Directive<HTMLElement, string | string[] | undefined> {
  return {
    mounted(el, { value }) {
      if (!hasPermission(value)) {
        el.remove();
      }
    },
  };
}
