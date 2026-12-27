import type { Role } from "@celeris/api/model";

/**
 * Role names in the current language, instead of the raw values sent by the server
 * 以当前语言显示角色名称，而不是服务器返回的原始值
 */
export function useRoleLabel() {
  const { t, te } = useI18n();

  function getRoleLabel(roles: Role | readonly Role[] = []): string {
    return [roles].flat().map(role => te(`role.${role}`) ? t(`role.${role}`) : role).join(" / ");
  }

  return { getRoleLabel };
}
