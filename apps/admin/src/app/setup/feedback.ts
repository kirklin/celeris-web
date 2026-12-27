import { useNaiveConfig } from "@celeris/vue";
import { createDiscreteApi } from "naive-ui";
import { i18n } from "~/app/setup/i18n";
import { useThemeStore } from "~/stores/theme";

/**
 * Messages and the loading bar for code that is not a component, such as requests and route guards.
 * Components use `useMessage()` and the like.
 * 供非组件代码使用的消息提示和进度条，例如请求和路由守卫。组件中请使用 `useMessage()` 等方法。
 */
export const useFeedback = createGlobalState(() => {
  const { tokens, isDark } = storeToRefs(useThemeStore());
  return createDiscreteApi(["message", "dialog", "notification", "loadingBar"], {
    configProviderProps: useNaiveConfig({ tokens, isDark, locale: i18n.global.locale }),
  });
});
