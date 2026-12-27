import type { AppPage } from "~/shared/pages";
import { TabStyleConstants } from "@celeris/core/tabs";

const pages: AppPage[] = [
  {
    path: "/chat",
    name: "ChatRoot",
    redirect: "/chat/index",
    meta: {
      title: "chat.title",
      icon: "icon-[ca--sparkle]",
      activeIcon: "icon-[ca--sparkle-filled]",
      shouldHideSubMenuInMenu: true,
      orderNumber: -9600,
    },
    children: [
      {
        path: "index",
        name: "Chat",
        component: () => import("./pages/ChatPage.vue"),
        meta: {
          title: "chat.title",
          icon: "icon-[ca--sparkle]",
          activeIcon: "icon-[ca--sparkle-filled]",
          // A half-written message survives a look at another page
          // 切换到其他页面后，尚未发送的内容仍会保留
          shouldKeepAlive: true,
          // Made of two panels, so there is no single page for a tab to join
          // 页面由两块面板组成，标签页无法与其中一块相连
          tabStyle: TabStyleConstants.FLOATING,
        },
      },
    ],
  },
];

export default pages;
