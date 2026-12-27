export interface Department {
  id: string;
  name: string;
  /**
   * The department above it, none for the organization itself
   * 上级部门，组织本身没有上级
   */
  parentId?: string;
}

/**
 * `invited` members have not logged in yet, `suspended` ones no longer can
 * `invited` 表示已邀请但尚未登录，`suspended` 表示已停用、无法登录
 */
export type MemberStatus = "active" | "invited" | "suspended";
export type EmploymentType = "fullTime" | "partTime" | "intern" | "contractor";

export interface Member {
  id: string;
  name: string;
  /**
   * Job title
   * 职务
   */
  title: string;
  departmentId: string;
  email: string;
  phone: string;
  status: MemberStatus;
  employmentType: EmploymentType;
  city?: string;
  /**
   * The first day at work, as `YYYY-MM-DD`
   * 入职日期，格式为 `YYYY-MM-DD`
   */
  joinedAt: string;
  /**
   * The person this member reports to
   * 直属上级
   */
  managerId?: string;
}

/**
 * What the member form sends. Without an ID a new member is added
 * 成员表单提交的内容，不传 id 时添加新成员
 */
export type MemberInput = Omit<Member, "id"> & { id?: string };

export interface Group {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  memberIds: string[];
  /**
   * Whether everyone in the organization can find and join it
   * 组织内的成员是否可以搜索并加入
   */
  isPublic: boolean;
  /**
   * As `YYYY-MM-DD`
   * 创建日期，格式为 `YYYY-MM-DD`
   */
  createdAt: string;
}

export type GroupInput = Pick<Group, "name" | "description" | "memberIds" | "isPublic"> & Partial<Pick<Group, "id" | "ownerId" | "createdAt">>;

export type NoticeChannel = "app" | "email" | "sms";
export type NoticeEvent = "approval" | "mention" | "member" | "security" | "report";

export interface OrganizationSettings {
  profile: {
    id: string;
    name: string;
    domain: string;
    industry: string;
    size: string;
    region: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    address: string;
  };
  security: {
    isTwoFactorRequired: boolean;
    passwordStrength: "low" | "medium" | "high";
    /**
     * Days until a login expires
     * 登录有效期，单位为天
     */
    sessionDays: number;
    /**
     * Addresses that may log in, everyone when it is empty
     * 允许登录的 IP 地址，为空时不限制
     */
    allowedIps: string[];
    hasWatermark: boolean;
    canShareOutside: boolean;
  };
  /**
   * Where each kind of notice is sent to
   * 各类通知的发送渠道
   */
  notices: Record<NoticeEvent, NoticeChannel[]>;
  adminIds: string[];
}
