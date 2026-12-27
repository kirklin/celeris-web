import type { OrganizationSettings } from "@celeris/api/model";
import type { Localized } from "../../utils/localize";
import { text } from "../../utils/localize";

export const fakeOrganizationSettings: Localized<OrganizationSettings> = {
  profile: {
    id: "ORG-2021-0301",
    name: text("示例公司", "Example Inc."),
    domain: "example.test",
    industry: text("企业软件", "Business software"),
    size: text("21-50 人", "21-50 people"),
    region: text("中国大陆", "Chinese mainland"),
    contactName: text("钟意", "Zoe Zhong"),
    contactEmail: "zoe.zhong@example.test",
    contactPhone: "138 0000 0025",
    address: text("上海市示例路 1 号", "1 Example Road, Shanghai"),
  },
  security: {
    isTwoFactorRequired: true,
    passwordStrength: "medium",
    sessionDays: 30,
    // Addresses reserved for documentation
    // 文档专用的保留地址
    allowedIps: ["192.0.2.0/24", "198.51.100.17"],
    hasWatermark: true,
    canShareOutside: false,
  },
  notices: {
    approval: ["app", "email"],
    mention: ["app"],
    member: ["app", "email"],
    security: ["app", "email", "sms"],
    report: ["email"],
  },
  adminIds: ["1", "25", "5"],
};
