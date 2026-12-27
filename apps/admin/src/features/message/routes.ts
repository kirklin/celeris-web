import type { AppPage } from "~/shared/pages";
import { TabStyleConstants } from "@celeris/core/tabs";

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
          // Made of two panels, so there is no single page for a tab to join
          // 页面由两块面板组成，标签页无法与其中一块相连
          tabStyle: TabStyleConstants.FLOATING,
        },
      },
    ],
  },
];

export default pages;
