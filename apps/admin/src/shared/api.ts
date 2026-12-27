import type { GlobEnvConfig } from "@celeris/core/env";
import type { HttpClientOptions } from "@celeris/core/request";
import { createApi } from "@celeris/api";
import { getAppGlobalConfig } from "@celeris/core/env";
import { createHttpClient } from "@celeris/core/request";

/**
 * The runtime configuration of the app, which can still be changed after the build
 * 应用的运行时配置，构建后仍可修改
 */
export const globSetting = getAppGlobalConfig(import.meta.env as unknown as GlobEnvConfig);

type ApiHandlers = Pick<HttpClientOptions, "getToken" | "getLocale" | "onError" | "onSuccess" | "onSessionExpired">;

let handlers: ApiHandlers = {};

/**
 * Connect the requests to the rest of the app. The stores send requests and the requests need the stores,
 * so the connection is made once at startup, see `app/setup/http.ts`.
 * 将请求与应用的其他部分连接起来。store 会发送请求，请求又需要读取 store，
 * 因此在启动时统一连接，见 `app/setup/http.ts`。
 */
export function configureApi(options: ApiHandlers): void {
  handlers = options;
}

export const api = createApi(createHttpClient({
  apiUrl: globSetting.API_URL,
  urlPrefix: globSetting.API_URL_PREFIX,
  getToken: () => handlers.getToken?.(),
  getLocale: () => handlers.getLocale?.() ?? "en",
  onError: (...args) => handlers.onError?.(...args),
  onSuccess: (...args) => handlers.onSuccess?.(...args),
  onSessionExpired: () => handlers.onSessionExpired?.(),
}));
