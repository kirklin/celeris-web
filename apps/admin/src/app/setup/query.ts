import type { App } from "vue";
import { HttpRequestError, REQUEST_QUERY_DEFAULTS } from "@celeris/core/request";
import { getErrorMessage } from "@celeris/core/utils";
import { QueryCache, QueryClient, VueQueryPlugin } from "@tanstack/vue-query";
import { useFeedback } from "~/app/setup/feedback";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      ...REQUEST_QUERY_DEFAULTS,
      // Coming back to a page within a minute shows the same data without asking again
      // 一分钟内回到页面时直接显示已有数据，不再重新请求
      staleTime: 60 * 1000,
    },
  },
  queryCache: new QueryCache({
    // Only called once every retry has failed
    // 所有重试都失败后才会调用一次
    onError: (error) => {
      if (error instanceof HttpRequestError && error.reason === "canceled") {
        return;
      }
      useFeedback().message.error(getErrorMessage(error));
    },
  }),
});

export function setupQuery(app: App): void {
  app.use(VueQueryPlugin, { queryClient });
}
