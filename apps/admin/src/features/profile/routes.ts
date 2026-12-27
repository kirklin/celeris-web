import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/profile/index",
    name: "Profile",
    component: () => import("./pages/ProfilePage.vue"),
    meta: {
      title: "profile.title",
      icon: "icon-[ca--user]",
      activeIcon: "icon-[ca--user-filled]",
      shouldHideInMenu: true,
    },
  },
];

export default pages;
