import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/profile/index",
    name: "Profile",
    component: () => import("./pages/ProfilePage.vue"),
    meta: {
      title: "profile.title",
      icon: "icon-[tabler--user]",
      shouldHideInMenu: true,
    },
  },
];

export default pages;
