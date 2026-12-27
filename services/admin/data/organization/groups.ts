import type { Group } from "@celeris/api/model";
import type { Localized } from "../../utils/localize";
import { CURRENT_USER_ID, text } from "../../utils/localize";

export const fakeGroups: Localized<Group>[] = [
  {
    id: "launch",
    name: text("新版发布项目组", "Launch team"),
    description: text("跟进新版本的发布进度、风险和对外说明", "Schedule, risks and announcements of the next release"),
    ownerId: "30",
    memberIds: ["30", CURRENT_USER_ID, "4", "6", "10", "14", "17", "19"],
    isPublic: false,
    createdAt: "2026-10-12",
  },
  {
    id: "frontend",
    name: text("前端组", "Frontend"),
    description: text("组件、规范和日常技术讨论", "Components, conventions and everyday questions"),
    ownerId: "10",
    memberIds: ["10", CURRENT_USER_ID, "5", "11", "12", "13"],
    isPublic: true,
    createdAt: "2021-08-23",
  },
  {
    id: "design-review",
    name: text("设计评审", "Design review"),
    description: text("每周二、周四评审，提前一天提交设计稿", "Tuesdays and Thursdays. Share your draft the day before"),
    ownerId: "4",
    memberIds: ["4", CURRENT_USER_ID, "30", "6", "7", "8", "9", "10"],
    isPublic: true,
    createdAt: "2022-05-20",
  },
  {
    id: "everyone",
    name: text("全员群", "Everyone"),
    description: text("公司通知和活动", "News and events of the company"),
    ownerId: "25",
    memberIds: ["25", CURRENT_USER_ID, "2", "30", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "17", "18", "19", "20", "21", "22", "23", "27", "28"],
    isPublic: true,
    createdAt: "2021-03-01",
  },
  {
    id: "feedback",
    name: text("客户反馈", "Customer feedback"),
    description: text("汇总客户提出的问题和建议，每周整理一次", "Questions and ideas from customers, sorted once a week"),
    ownerId: "22",
    memberIds: ["22", CURRENT_USER_ID, "30", "6", "19", "21", "23"],
    isPublic: true,
    createdAt: "2023-01-09",
  },
  {
    id: "on-call",
    name: text("值班响应", "On call"),
    description: text("线上问题的处理和复盘", "Incidents, and what we learned from them"),
    ownerId: "14",
    memberIds: ["14", "5", "10", "15", "17", "18"],
    isPublic: false,
    createdAt: "2022-08-01",
  },
  {
    id: "book-club",
    name: text("读书会", "Book club"),
    description: text("每月共读一本书，月底交流心得", "One book a month, and a talk about it at the end"),
    ownerId: "20",
    memberIds: ["20", "2", "8", "17", "23", "28"],
    isPublic: true,
    createdAt: "2024-04-23",
  },
];
