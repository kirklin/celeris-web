import type { ApprovalRequest } from "@celeris/api/model";
import type { Localized } from "../../utils/localize";
import { CURRENT_USER_ID, text } from "../../utils/localize";
import { getDateFromToday, getTimeOfDay, HOUR } from "../../utils/time";

export function createFakeApprovalRequests(): Localized<ApprovalRequest>[] {
  return [
    {
      id: "AP-1042",
      formId: "purchase",
      applicantId: "10",
      status: "pending",
      createdAt: Date.now() - 3 * HOUR,
      items: [
        { label: text("采购内容", "What to buy"), value: text("27 英寸显示器", "27-inch screens") },
        { label: text("数量", "Quantity"), value: "4" },
        { label: text("金额", "Amount"), value: "¥9,600" },
        { label: text("事由", "Reason"), value: text("新同事入职，工位缺少显示器", "Two desks for new colleagues, two to replace old ones") },
      ],
      steps: [
        { memberId: "5", status: "approved", decidedAt: Date.now() - 2 * HOUR, comment: text("预算内，同意", "Within the budget") },
        { memberId: CURRENT_USER_ID, status: "pending" },
        { memberId: "27", status: "waiting" },
      ],
    },
    {
      id: "AP-1041",
      formId: "leave",
      applicantId: "4",
      status: "pending",
      createdAt: getTimeOfDay(-1, "17:45"),
      items: [
        { label: text("请假类型", "Kind of leave"), value: text("年假", "Holiday") },
        { label: text("起止日期", "From and to"), value: `${getDateFromToday(5)} - ${getDateFromToday(7)}` },
        { label: text("天数", "Days"), value: "3" },
        { label: text("事由", "Reason"), value: text("回家探亲，工作已交接给温言", "Visiting family. Wendy takes over") },
      ],
      steps: [
        { memberId: CURRENT_USER_ID, status: "pending" },
        { memberId: "25", status: "waiting" },
      ],
    },
    {
      id: "AP-1039",
      formId: "contract",
      applicantId: "22",
      status: "pending",
      createdAt: getTimeOfDay(-2, "11:20"),
      items: [
        { label: text("签约方", "Other party"), value: text("示例客户有限公司", "Sample Customer Ltd.") },
        { label: text("合同类型", "Kind of contract"), value: text("销售合同", "Sales") },
        { label: text("金额", "Amount"), value: "¥286,000" },
        { label: text("起止日期", "From and to"), value: `${getDateFromToday(5)} - ${getDateFromToday(370)}` },
      ],
      steps: [
        { memberId: "27", status: "approved", decidedAt: getTimeOfDay(-1, "10:05") },
        { memberId: CURRENT_USER_ID, status: "pending" },
      ],
    },
    {
      id: "AP-1036",
      formId: "trip",
      applicantId: CURRENT_USER_ID,
      status: "pending",
      createdAt: getTimeOfDay(-2, "09:30"),
      items: [
        { label: text("目的地", "Destination"), value: text("深圳", "Shenzhen") },
        { label: text("起止日期", "From and to"), value: `${getDateFromToday(9)} - ${getDateFromToday(11)}` },
        { label: text("预算", "Budget"), value: "¥5,200" },
        { label: text("事由", "Reason"), value: text("拜访客户并参加行业交流会", "Customer visits and a meetup") },
      ],
      steps: [
        { memberId: "25", status: "approved", decidedAt: getTimeOfDay(-1, "14:12") },
        { memberId: "27", status: "pending" },
      ],
    },
    {
      id: "AP-1031",
      formId: "expense",
      applicantId: CURRENT_USER_ID,
      status: "approved",
      createdAt: getTimeOfDay(-8, "16:00"),
      items: [
        { label: text("费用类型", "Kind of expense"), value: text("差旅", "Travel") },
        { label: text("金额", "Amount"), value: "¥3,468" },
        { label: text("发生日期", "Date"), value: getDateFromToday(-12) },
      ],
      steps: [{ memberId: "27", status: "approved", decidedAt: getTimeOfDay(-7, "10:30") }],
    },
    {
      id: "AP-1028",
      formId: "recruitment",
      applicantId: "14",
      status: "approved",
      createdAt: getTimeOfDay(-10, "13:25"),
      items: [
        { label: text("岗位名称", "Job title"), value: text("后端工程师", "Backend engineer") },
        { label: text("招聘人数", "Openings"), value: "1" },
        { label: text("事由", "Reason"), value: text("补充值班人手", "One more person for on-call shifts") },
      ],
      steps: [
        { memberId: "5", status: "approved", decidedAt: getTimeOfDay(-9, "09:15") },
        { memberId: CURRENT_USER_ID, status: "approved", decidedAt: getTimeOfDay(-9, "11:48") },
      ],
    },
    {
      id: "AP-1024",
      formId: "supplies",
      applicantId: "20",
      status: "rejected",
      createdAt: getTimeOfDay(-14, "10:10"),
      items: [
        { label: text("物品名称", "Item"), value: text("人体工学椅", "Desk chair") },
        { label: text("数量", "Quantity"), value: "2" },
      ],
      steps: [{ memberId: CURRENT_USER_ID, status: "rejected", decidedAt: getTimeOfDay(-13, "18:02"), comment: text("仓库还有库存，请直接领取", "We still have two in storage, please take those") }],
    },
  ];
}
