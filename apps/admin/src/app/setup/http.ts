import type { MessageMode } from "@celeris/core/request";
import { createSessionExpiryHandler } from "@celeris/core/session";
import { field, logger } from "@kirklin/logger";
import { router } from "~/app/router";
import { createLoginLocation } from "~/app/router/login";
import { useFeedback } from "~/app/setup/feedback";
import { i18n } from "~/app/setup/i18n";
import { configureApi } from "~/shared/api";
import { useUserStore } from "~/stores/user";

/**
 * Connect the requests to the user, the language and the messages
 * 将请求与用户、语言和消息提示连接起来
 */
export function setupHttp(): void {
  const userStore = useUserStore();

  configureApi({
    getToken: () => userStore.token,
    getLocale: () => i18n.global.locale.value,
    onError: (message, mode) => showMessage("error", message, mode),
    onSuccess: (message, mode) => showMessage("success", message, mode),
    onSessionExpired: createSessionExpiryHandler({
      isLoggedIn: () => Boolean(userStore.token),
      onExpired: handleSessionExpired,
    }),
  });
}

function showMessage(type: "success" | "error", content: string, mode: MessageMode) {
  const { message, dialog, notification } = useFeedback();
  const title = i18n.global.t(`common.${type}`);

  if (mode === "message") {
    message[type](content);
  } else if (mode === "dialog") {
    dialog[type]({ title, content });
  } else if (mode === "notification") {
    notification[type]({ title, content, duration: 5000 });
  } else {
    logger.debug(`request ${type}`, field("content", content));
  }
}

/**
 * The server no longer accepts the token: log in again, then come back to the current page.
 * 服务器不再接受当前令牌：重新登录后回到当前页面。
 */
async function handleSessionExpired(): Promise<void> {
  useUserStore().resetUserState();
  const { matched, fullPath } = router.currentRoute.value;
  // During the first navigation nothing is matched yet, and the access guard redirects by itself
  // 首次导航时还没有匹配的路由，由权限守卫负责跳转
  if (matched.length) {
    await router.push(createLoginLocation(fullPath));
  }
}
