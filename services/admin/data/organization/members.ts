import type { EmploymentType, Member, MemberStatus } from "@celeris/api/model";
import type { Localized, LocalizedText } from "../../utils/localize";
import { text } from "../../utils/localize";

interface MemberDraft {
  id: string;
  name: LocalizedText | string;
  // The part of the address before the @
  // 邮箱中 @ 之前的部分
  account: string;
  title: LocalizedText;
  departmentId: string;
  managerId?: string;
  city: LocalizedText;
  joinedAt: string;
  status?: MemberStatus;
  employmentType?: EmploymentType;
}

const shanghai = text("上海", "Shanghai");
const beijing = text("北京", "Beijing");
const shenzhen = text("深圳", "Shenzhen");
const hangzhou = text("杭州", "Hangzhou");

// The first three are the accounts of the demo, see `fakeUserList`
// 前三位是演示账号，见 `fakeUserList`
const drafts: MemberDraft[] = [
  { id: "1", name: "Kirk Lin", account: "kirk.lin", title: text("首席执行官", "CEO"), departmentId: "organization", city: shanghai, joinedAt: "2021-03-01" },
  { id: "2", name: "Celeris User", account: "celeris.user", title: text("产品助理", "Product assistant"), departmentId: "product", managerId: "30", city: shanghai, joinedAt: "2025-07-14", employmentType: "intern" },
  { id: "3", name: "Guest", account: "guest", title: text("外部顾问", "Consultant"), departmentId: "operations", managerId: "19", city: hangzhou, joinedAt: "2025-11-03", employmentType: "contractor" },
  { id: "30", name: text("陈思远", "Owen Chen"), account: "owen.chen", title: text("产品总监", "Head of product"), departmentId: "product", managerId: "1", city: shanghai, joinedAt: "2021-04-12" },
  { id: "4", name: text("苏晴", "Iris Su"), account: "iris.su", title: text("设计总监", "Head of design"), departmentId: "design", managerId: "1", city: hangzhou, joinedAt: "2021-06-01" },
  { id: "5", name: text("周航", "Leo Zhou"), account: "leo.zhou", title: text("技术总监", "Head of engineering"), departmentId: "engineering", managerId: "1", city: shanghai, joinedAt: "2021-03-15" },
  { id: "6", name: text("许知夏", "Nora Xu"), account: "nora.xu", title: text("产品经理", "Product manager"), departmentId: "product", managerId: "30", city: shanghai, joinedAt: "2022-09-05" },
  { id: "7", name: text("顾明", "Miles Gu"), account: "miles.gu", title: text("产品经理", "Product manager"), departmentId: "product", managerId: "30", city: beijing, joinedAt: "2023-02-20" },
  { id: "8", name: text("温言", "Wendy Wen"), account: "wendy.wen", title: text("体验设计师", "Product designer"), departmentId: "design", managerId: "4", city: hangzhou, joinedAt: "2022-05-16" },
  { id: "9", name: text("沈北", "Ben Shen"), account: "ben.shen", title: text("视觉设计师", "Visual designer"), departmentId: "design", managerId: "4", city: shanghai, joinedAt: "2024-03-11", employmentType: "contractor" },
  { id: "10", name: text("何以安", "Anna He"), account: "anna.he", title: text("前端负责人", "Frontend lead"), departmentId: "frontend", managerId: "5", city: shanghai, joinedAt: "2021-08-23" },
  { id: "11", name: text("罗一", "Eli Luo"), account: "eli.luo", title: text("前端工程师", "Frontend engineer"), departmentId: "frontend", managerId: "10", city: hangzhou, joinedAt: "2022-11-07" },
  { id: "12", name: text("叶青", "Yara Ye"), account: "yara.ye", title: text("前端工程师", "Frontend engineer"), departmentId: "frontend", managerId: "10", city: shenzhen, joinedAt: "2023-07-03" },
  { id: "13", name: text("唐小北", "Theo Tang"), account: "theo.tang", title: text("前端实习生", "Frontend intern"), departmentId: "frontend", managerId: "10", city: shanghai, joinedAt: "2026-07-01", employmentType: "intern" },
  { id: "14", name: text("江河", "Hugo Jiang"), account: "hugo.jiang", title: text("后端负责人", "Backend lead"), departmentId: "backend", managerId: "5", city: beijing, joinedAt: "2021-05-10" },
  { id: "15", name: text("宋词", "Cleo Song"), account: "cleo.song", title: text("后端工程师", "Backend engineer"), departmentId: "backend", managerId: "14", city: beijing, joinedAt: "2022-04-18" },
  { id: "16", name: text("方远", "Finn Fang"), account: "finn.fang", title: text("后端工程师", "Backend engineer"), departmentId: "backend", managerId: "14", city: shanghai, joinedAt: "2024-08-26", status: "suspended" },
  { id: "17", name: text("白露", "Lucy Bai"), account: "lucy.bai", title: text("测试负责人", "Quality lead"), departmentId: "quality", managerId: "5", city: shanghai, joinedAt: "2022-01-10" },
  { id: "18", name: text("秦川", "Quinn Qin"), account: "quinn.qin", title: text("测试工程师", "Test engineer"), departmentId: "quality", managerId: "17", city: shenzhen, joinedAt: "2025-03-17" },
  { id: "19", name: text("林晚", "Vera Lin"), account: "vera.lin", title: text("运营总监", "Head of operations"), departmentId: "operations", managerId: "1", city: shanghai, joinedAt: "2021-10-08" },
  { id: "20", name: text("孟夏", "Mia Meng"), account: "mia.meng", title: text("内容运营", "Content manager"), departmentId: "operations", managerId: "19", city: hangzhou, joinedAt: "2023-06-19" },
  { id: "21", name: text("石磊", "Rock Shi"), account: "rock.shi", title: text("用户运营", "Community manager"), departmentId: "operations", managerId: "19", city: shanghai, joinedAt: "2024-10-14", employmentType: "partTime" },
  { id: "22", name: text("高远", "Gavin Gao"), account: "gavin.gao", title: text("销售总监", "Head of sales"), departmentId: "sales", managerId: "1", city: beijing, joinedAt: "2021-09-13" },
  { id: "23", name: text("郑好", "Joy Zheng"), account: "joy.zheng", title: text("客户经理", "Account manager"), departmentId: "sales", managerId: "22", city: shenzhen, joinedAt: "2023-04-03" },
  { id: "24", name: text("于飞", "Felix Yu"), account: "felix.yu", title: text("客户经理", "Account manager"), departmentId: "sales", managerId: "22", city: beijing, joinedAt: "2026-12-21", status: "invited" },
  { id: "25", name: text("钟意", "Zoe Zhong"), account: "zoe.zhong", title: text("人力资源经理", "People manager"), departmentId: "people", managerId: "1", city: shanghai, joinedAt: "2021-12-06" },
  { id: "26", name: text("丁香", "Dina Ding"), account: "dina.ding", title: text("招聘专员", "Recruiter"), departmentId: "people", managerId: "25", city: shanghai, joinedAt: "2026-12-14", status: "invited" },
  { id: "27", name: text("金鑫", "Kim Jin"), account: "kim.jin", title: text("财务经理", "Finance manager"), departmentId: "finance", managerId: "1", city: shanghai, joinedAt: "2021-07-19" },
  { id: "28", name: text("安宁", "Annie An"), account: "annie.an", title: text("会计", "Accountant"), departmentId: "finance", managerId: "27", city: shanghai, joinedAt: "2023-09-11" },
];

export const fakeMembers: Localized<Member>[] = drafts.map(({ account, status = "active", employmentType = "fullTime", ...member }) => ({
  ...member,
  status,
  employmentType,
  email: `${account}@example.test`,
  phone: `138 0000 ${member.id.padStart(4, "0")}`,
}));
