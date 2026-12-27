import type { WorkplaceOverview } from "@celeris/api/model";
import type { Localized } from "../../utils/localize";
import { text } from "../../utils/localize";
import { getDateFromToday, getTimeOfDay } from "../../utils/time";

export function createFakeWorkplace(): Localized<WorkplaceOverview> {
  return {
    announcements: [
      {
        id: "holiday",
        title: text("元旦放假安排", "New Year holiday"),
        content: text("1 月 1 日至 3 日放假，1 月 4 日正常上班。值班安排见“值班响应”群组。", "We’re closed from January 1 to 3 and back on January 4. See the On call group for who’s on duty."),
        departmentId: "people",
        publishedAt: getTimeOfDay(-1, "10:00"),
        isRead: false,
      },
      {
        id: "expenses",
        title: text("年度报销截止时间", "Last day for expenses"),
        content: text("今年的费用请在本月 30 日前提交报销，逾期计入明年预算。", "Hand in this year’s expenses by the 30th. Later ones count towards next year."),
        departmentId: "finance",
        publishedAt: getTimeOfDay(-3, "15:30"),
        isRead: false,
      },
      {
        id: "devices",
        title: text("办公设备盘点", "Device check"),
        content: text("行政会在本周核对设备编号，请将电脑和显示器留在工位。", "We’re checking serial numbers this week. Please leave your computer and screen at your desk."),
        departmentId: "operations",
        publishedAt: getTimeOfDay(-6, "09:20"),
        isRead: true,
      },
    ],
    events: [
      { id: "standup", title: text("站会", "Stand-up"), startsAt: getTimeOfDay(0, "10:00"), endsAt: getTimeOfDay(0, "10:15"), location: text("线上会议", "Online"), memberIds: ["5", "10", "14", "17"] },
      { id: "launch", title: text("新版发布评审", "Launch review"), startsAt: getTimeOfDay(0, "14:00"), endsAt: getTimeOfDay(0, "15:00"), location: text("3 楼会议室", "Room 3"), memberIds: ["30", "4", "6", "10", "19"] },
      { id: "one-on-one", title: text("与苏晴一对一沟通", "1:1 with Iris"), startsAt: getTimeOfDay(0, "16:30"), endsAt: getTimeOfDay(0, "17:00"), location: text("2 楼茶水间", "Kitchen, 2nd floor"), memberIds: ["4"] },
    ],
    tasks: [
      { id: "release-notes", title: text("确认新版发布说明", "Check the release notes"), dueDate: getDateFromToday(0), isDone: false },
      { id: "budget", title: text("审核第一季度预算", "Review the budget for Q1"), dueDate: getDateFromToday(1), isDone: false },
      { id: "interview", title: text("填写前端候选人的面试评价", "Write up the frontend interview"), dueDate: getDateFromToday(2), isDone: false },
      { id: "okr", title: text("更新本季度目标进度", "Update this quarter’s goals"), dueDate: getDateFromToday(4), isDone: false },
      { id: "contract", title: text("寄回已签署的服务合同", "Send back the signed contract"), dueDate: getDateFromToday(-1), isDone: true },
    ],
  };
}
