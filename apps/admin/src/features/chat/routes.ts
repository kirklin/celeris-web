import type { AppPage } from "~/shared/pages";

const pages: AppPage[] = [
  {
    path: "/chat",
    name: "ChatRoot",
    redirect: "/chat/index",
    meta: {
      title: "chat.title",
      icon: "icon-[ca--chat]",
      activeIcon: "icon-[ca--chat-filled]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -9999,
    },
    children: [
      {
        path: "index",
        name: "Chat",
        component: () => import("./pages/ChatPage.vue"),
        meta: {
          title: "chat.title",
          icon: "icon-[ca--chat]",
          activeIcon: "icon-[ca--chat-filled]",
          // A half-written message survives a look at another page
          // 切换到其他页面后，尚未发送的内容仍会保留
          shouldKeepAlive: true,
        },
      },
    ],
  },
];

export default pages;
