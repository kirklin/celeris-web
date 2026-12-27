import type { Department } from "@celeris/api/model";
import type { Localized } from "../../utils/localize";
import { text } from "../../utils/localize";

export const fakeDepartments: Localized<Department>[] = [
  { id: "organization", name: text("示例公司", "Example Inc.") },
  { id: "product", name: text("产品部", "Product"), parentId: "organization" },
  { id: "design", name: text("设计部", "Design"), parentId: "organization" },
  { id: "engineering", name: text("研发部", "Engineering"), parentId: "organization" },
  { id: "frontend", name: text("前端组", "Frontend"), parentId: "engineering" },
  { id: "backend", name: text("后端组", "Backend"), parentId: "engineering" },
  { id: "quality", name: text("测试组", "Quality"), parentId: "engineering" },
  { id: "operations", name: text("运营部", "Operations"), parentId: "organization" },
  { id: "sales", name: text("销售部", "Sales"), parentId: "organization" },
  { id: "people", name: text("人力资源部", "People"), parentId: "organization" },
  { id: "finance", name: text("财务部", "Finance"), parentId: "organization" },
];
