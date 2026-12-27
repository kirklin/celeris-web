import type { HttpClientOptions } from "@celeris/core/request";
import { createHttpClient, REQUEST_QUERY_DEFAULTS } from "@celeris/core/request";
import { QueryClient } from "@tanstack/query-core";
import { describe, expect, it, vi } from "vitest";
import { createApi } from "../index";

type Adapter = Extract<NonNullable<HttpClientOptions["adapter"]>, (...args: any[]) => unknown>;
type RequestConfig = Parameters<Adapter>[0];

function setup(respond: (config: RequestConfig) => unknown) {
  const requests: RequestConfig[] = [];
  const onError = vi.fn();
  const adapter: Adapter = async (config) => {
    requests.push(config);
    const data = respond(config);
    return { data: { code: 0, data }, status: 200, statusText: "OK", headers: {}, config };
  };
  const api = createApi(createHttpClient({ apiUrl: "/api", adapter, getToken: () => "token", onError }));
  return { api, requests, onError };
}

describe("createApi", () => {
  it("sends the account in the body, never in the address", async () => {
    const { api, requests } = setup(() => ({ token: "new" }));
    await expect(api.login({ username: "kirk", password: "secret" })).resolves.toEqual({ token: "new" });
    const [{ url, params, data, headers }] = requests;
    expect(url).toBe("/api/auth/login");
    expect(params).toBeUndefined();
    expect(JSON.parse(data)).toEqual({ username: "kirk", password: "secret" });
    // An old login must not travel along
    // 不应携带旧的登录信息
    expect(headers.Authorization).toBeUndefined();
  });

  it("works with TanStack Query", async () => {
    const { api } = setup(({ url }) => ({ url }));
    const queryClient = new QueryClient({ defaultOptions: { queries: REQUEST_QUERY_DEFAULTS } });
    await expect(queryClient.fetchQuery(api.queries.dataOverview())).resolves.toEqual({ url: "/api/dashboard/data-overview" });
  });

  it("leaves the errors of queries to the app", async () => {
    const { api, onError } = setup(() => {
      throw new Error("broken");
    });
    await expect(api.queries.apiUsage().queryFn({ signal: new AbortController().signal })).rejects.toThrow();
    expect(onError).toHaveBeenCalledWith(expect.any(String), "none");
  });
});
