import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/message",
    name: "MessageRoot",
    redirect: "/message/index",
    meta: {
      title: "message.title",
      icon: "icon-[ca--chat]",
      activeIcon: "icon-[ca--chat-filled]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -9900,
    },
    children: [
      {
        path: "index",
        name: "Message",
        component: () => import("./pages/MessagePage.vue"),
        meta: {
          title: "message.title",
          icon: "icon-[ca--chat]",
          activeIcon: "icon-[ca--chat-filled]",
          // Drafts and the place in a conversation survive a look at another page
          // 切换到其他页面后，草稿和浏览位置仍会保留
          shouldKeepAlive: true,
        },
      },
    ],
  },
];

export default pages;
