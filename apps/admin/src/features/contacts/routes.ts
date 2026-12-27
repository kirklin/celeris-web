import type { AppPage } from "~/shared/pages";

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
        meta: { title: "contacts.members.title" },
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
