import type { PermissionMode } from "./constants";
import { PermissionModeConstants } from "./constants";

export interface PermissionContext {
  /**
   * The permission mode of the app
   * 应用的权限模式
   */
  mode: PermissionMode;
  /**
   * Roles of the current user, used by the two frontend modes
   * 当前用户的角色，用于两种前端模式
   */
  roles: readonly string[];
  /**
   * Permission codes of the current user, used by the backend mode
   * 当前用户的权限码，用于后端模式
   */
  codes: readonly string[];
}

/**
 * Determine whether the user has one of the given permissions
 * 判断用户是否拥有给定权限中的任意一项
 *
 * `required` is a role or a permission code, depending on the mode. Nothing required means everyone may.
 * `required` 是角色或权限码，取决于权限模式。没有要求时表示所有人都可以。
 */
export function hasPermission(required: string | readonly string[] | undefined, { mode, roles, codes }: PermissionContext): boolean {
  if (required === undefined) {
    return true;
  }
  const owned = mode === PermissionModeConstants.BACKEND ? codes : roles;
  return [required].flat().some(permission => owned.includes(permission));
}
