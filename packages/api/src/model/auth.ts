/**
 * The roles the server knows
 * 服务器定义的角色
 */
export const RoleConstants = {
  ADMIN: "admin",
  USER: "user",
  GUEST: "guest",
} as const;

export type Role = typeof RoleConstants[keyof typeof RoleConstants];

export interface UserInfo {
  /**
   * User ID
   * 用户 id
   */
  id: string;
  /**
   * Username
   * 用户名
   */
  username: string;
  /**
   * Full name
   * 真实姓名
   */
  fullName?: string;
  /**
   * Email address
   * 邮箱
   */
  email?: string;
  /**
   * Phone number
   * 手机号码
   */
  phone?: string;
  /**
   * Avatar URL
   * 头像地址
   */
  avatarUrl?: string;
  /**
   * The page to open after logging in
   * 登录后打开的页面
   */
  homePageUrl?: string;
  /**
   * Roles of the user
   * 用户拥有的角色
   */
  roles: Role[];
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  /**
   * Sent with every later request
   * 之后的每个请求都会携带
   */
  token: string;
}
