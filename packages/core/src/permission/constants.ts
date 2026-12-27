/**
 * Where the menu and the pages a user may open come from
 * 用户可访问的菜单和页面从何而来
 */
export const PermissionModeConstants = {
  /**
   * Pages are filtered by role, and the menu is written by hand.
   * 角色权限：页面按角色过滤，菜单手动编写。
   */
  ROLE: "role",

  /**
   * Pages are filtered by role, and the menu is built from them.
   * 路由映射权限：页面按角色过滤，菜单根据页面生成。
   */
  ROUTE_MAPPING: "route-mapping",

  /**
   * The server sends the pages and the permission codes.
   * 后端权限：页面和权限码由后端返回。
   */
  BACKEND: "backend",
} as const;

export type PermissionMode = typeof PermissionModeConstants[keyof typeof PermissionModeConstants];
