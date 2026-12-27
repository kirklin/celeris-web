export type ApprovalCategory = "attendance" | "finance" | "personnel" | "administration";
export type ApprovalStatus = "pending" | "approved" | "rejected" | "withdrawn";

/**
 * One field of a form. The app builds the form from this list, so a new kind of request needs no new page
 * 表单中的一个字段。应用根据字段列表生成表单，新增审批类型不需要新页面
 */
export interface ApprovalField {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "money" | "select" | "date" | "dateRange";
  isRequired: boolean;
  options?: string[];
}

export interface ApprovalForm {
  id: string;
  name: string;
  description: string;
  category: ApprovalCategory;
  /**
   * An icon of the set, such as `ca:calendar`
   * 图标集中的图标，例如 `ca:calendar`
   */
  icon: string;
  /**
   * The name of a preset colour of the theme
   * 主题预设颜色的名称
   */
  color: string;
  fields: ApprovalField[];
  /**
   * Who has to approve it, one after the other
   * 审批人，按顺序依次审批
   */
  approverIds: string[];
}

export interface ApprovalStep {
  memberId: string;
  /**
   * `waiting` steps come after the pending one
   * `waiting` 表示还没轮到，排在待处理的步骤之后
   */
  status: "waiting" | "pending" | "approved" | "rejected";
  /**
   * When it was decided, in milliseconds
   * 处理时间，毫秒时间戳
   */
  decidedAt?: number;
  comment?: string;
}

export interface ApprovalRequest {
  id: string;
  formId: string;
  applicantId: string;
  status: ApprovalStatus;
  /**
   * In milliseconds
   * 提交时间，毫秒时间戳
   */
  createdAt: number;
  /**
   * What was filled in, ready to be shown
   * 填写的内容，可直接展示
   */
  items: { label: string; value: string }[];
  steps: ApprovalStep[];
}

export type ApprovalSubmission = Pick<ApprovalRequest, "formId" | "items" | "applicantId">;

export interface ApprovalDecision {
  requestId: string;
  isApproved: boolean;
  comment?: string;
}
