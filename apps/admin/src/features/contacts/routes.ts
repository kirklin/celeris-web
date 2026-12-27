import type { AppPage } from "~/shared/pages";
import { TabStyleConstants } from "@celeris/core/tabs";

const pages: AppPage[] = [
  {
    path: "/contacts",
    name: "Contacts",
    redirect: "/contacts/members",
    meta: {
      title: "contacts.title",
      icon: "icon-[ca--contacts]",
      activeIcon: "icon-[ca--contacts-filled]",
      orderNumber: -9800,
    },
    children: [
      {
        path: "members",
        name: "Members",
        component: () => import("./pages/MembersPage.vue"),
        meta: {
          title: "contacts.members.title",
          // Made of two blocks side by side, so there is no single page for a tab to join
          // 页面由左右两个区块组成，标签页无法与其中一块相连
          tabStyle: TabStyleConstants.FLOATING,
        },
      },
      {
        path: "groups",
        name: "Groups",
        component: () => import("./pages/GroupsPage.vue"),
        meta: { title: "contacts.groups.title" },
      },
    ],
  },
];

export default pages;
