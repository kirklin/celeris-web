import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import type { CreateAxiosOptions } from "../axiosTransform";
import type { RequestOptions } from "../types";
import { LocalesEngine } from "@celeris/locale";
import { AxiosError, isCancel } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HttpRequestEngine } from "../../requestConfiguration";
import { AxiosCanceler } from "../axiosCancel";
import { HttpRequestError } from "../HttpRequestError";
import { createHttpClient } from "../index";

interface Reply {
  status?: number;
  data?: unknown;
  code?: string;
}

const onError = vi.fn();
const onUnauthorized = vi.fn();
const onTimeout = vi.fn();

function createClient(replies: Reply[], options: Partial<CreateAxiosOptions> = {}, requestOptions: RequestOptions = {}) {
  const sent: InternalAxiosRequestConfig[] = [];
  const adapter: AxiosAdapter = async (config) => {
    const { status = 200, data, code } = replies[Math.min(sent.length, replies.length - 1)];
    sent.push(config);
    if (code) {
      throw new AxiosError(code, code, config);
    }
    const response = { status, data, config, headers: {}, statusText: "" } as AxiosResponse;
    if (status >= 400) {
      throw new AxiosError(`status ${status}`, "ERR_BAD_REQUEST", config, null, response);
    }
    return response;
  };
  const client = createHttpClient({
    adapter,
    ...options,
    requestOptions: { apiUrl: "/api", retryOptions: { shouldRetry: true, retryCount: 2, retryWaitTime: 1 }, ...requestOptions },
  });
  return { client, sent };
}

beforeEach(() => {
  vi.clearAllMocks();
  LocalesEngine.setLocale("en");
  HttpRequestEngine.initRequest(() => ({ getToken: () => "token-1" }));
  HttpRequestEngine.setErrorMessageHandler(onError);
  HttpRequestEngine.setUnauthorizedHandler(onUnauthorized);
  HttpRequestEngine.setTimeoutHandler(onTimeout);
});

describe("responses", () => {
  it("returns the data of a successful response", async () => {
    const { client } = createClient([{ data: { code: 0, data: [1, 2], message: "ok" } }]);
    await expect(client.get({ url: "/list" })).resolves.toEqual([1, 2]);
    expect(onError).not.toHaveBeenCalled();
  });

  it("rejects a business failure and shows its message once", async () => {
    const { client } = createClient([{ data: { code: -1, message: "Wrong password" } }]);
    const error = await client.post({ url: "/login" }).catch(e => e);
    expect(error).toBeInstanceOf(HttpRequestError);
    expect(error).toMatchObject({ message: "Wrong password", code: -1 });
    expect(onError).toHaveBeenCalledOnce();
  });

  it("treats 204 as a success without data", async () => {
    const { client } = createClient([{ status: 204 }]);
    await expect(client.delete({ url: "/item" })).resolves.toBeUndefined();
  });

  it("calls the timeout handler on code 408", async () => {
    const { client } = createClient([{ data: { code: 408, message: "" } }]);
    await expect(client.get({ url: "/list" })).rejects.toThrow();
    expect(onTimeout).toHaveBeenCalledOnce();
  });
});

describe("http errors", () => {
  it("rejects and calls the unauthorized handler on 401", async () => {
    const { client } = createClient([{ status: 401 }]);
    await expect(client.get({ url: "/me" })).rejects.toBeInstanceOf(AxiosError);
    expect(onUnauthorized).toHaveBeenCalledOnce();
    expect(onError).toHaveBeenCalledWith("Your session has expired. Log in again.", "message");
  });

  it("prefers the message sent by the server", async () => {
    const { client } = createClient([{ status: 400, data: { message: "Name is taken" } }]);
    await expect(client.post({ url: "/item" })).rejects.toThrow("Name is taken");
  });

  it("follows the current language", async () => {
    LocalesEngine.setLocale("zh");
    const { client } = createClient([{ status: 403 }]);
    await expect(client.post({ url: "/item" })).rejects.toThrow("你没有访问权限");
  });
});

describe("retry", () => {
  it("retries a GET until it succeeds", async () => {
    const { client, sent } = createClient([{ code: "ERR_NETWORK" }, { status: 503 }, { data: { code: 0, data: "ok" } }]);
    await expect(client.get({ url: "/list" })).resolves.toBe("ok");
    expect(sent).toHaveLength(3);
    expect(sent[2].url).toBe("/api/list");
    expect(onError).not.toHaveBeenCalled();
  });

  it("gives up after retryCount and shows one message", async () => {
    const { client, sent } = createClient([{ code: "ERR_NETWORK" }]);
    await expect(client.get({ url: "/list" })).rejects.toThrow();
    expect(sent).toHaveLength(3);
    expect(onError).toHaveBeenCalledOnce();
  });

  it.each([
    ["a POST", "post", { code: "ERR_NETWORK" }],
    ["a client error", "get", { status: 404 }],
    ["a timeout", "get", { code: "ECONNABORTED" }],
  ] as const)("never repeats %s", async (_name, method, reply) => {
    const { client, sent } = createClient([reply]);
    await expect(client[method]({ url: "/item" })).rejects.toThrow();
    expect(sent).toHaveLength(1);
  });
});

describe("request options", () => {
  const ok = { data: { code: 0, data: null } };

  it("lets a single request leave out the token", async () => {
    const { client, sent } = createClient([ok]);
    await client.get({ url: "/a" });
    await client.get({ url: "/b" }, { shouldSendTokenInHeader: false });
    expect(sent[0].headers.Authorization).toBe("token-1");
    expect(sent[1].headers.Authorization).toBeUndefined();
  });

  it("accepts a function as apiUrl", async () => {
    const { client, sent } = createClient([ok], {}, { apiUrl: () => "/v2" });
    await client.get({ url: "/a" });
    expect(sent[0].url).toBe("/v2/a");
  });

  it("keeps the interceptors after configAxios", async () => {
    const { client, sent } = createClient([ok]);
    client.configAxios({ ...(client as unknown as { options: CreateAxiosOptions }).options, authenticationScheme: "Bearer" });
    await client.get({ url: "/a" });
    expect(sent[0].headers.Authorization).toBe("Bearer token-1");
  });
});

describe("cancel", () => {
  function createHangingClient(requestOptions: RequestOptions = {}) {
    const adapter: AxiosAdapter = config => new Promise((_resolve, reject) => {
      config.signal?.addEventListener?.("abort", () => reject(new AxiosError("canceled", AxiosError.ERR_CANCELED, config)));
    });
    return createHttpClient({ adapter, requestOptions });
  }

  it("cancels every request in flight without telling the user", async () => {
    const client = createHangingClient();
    const results = Promise.allSettled([client.get({ url: "/a" }), client.post({ url: "/b" })]);
    await new Promise(resolve => setTimeout(resolve));
    new AxiosCanceler().removeAllPending();
    expect((await results).map(({ status }) => status)).toEqual(["rejected", "rejected"]);
    expect(onError).not.toHaveBeenCalled();
  });

  it("cancels only identical requests when asked to", async () => {
    const client = createHangingClient({ shouldIgnoreAbortController: false, shouldJoinTime: false });
    const first = client.get({ url: "/a", params: { page: 1 } }).catch(error => error);
    const other = vi.fn();
    client.get({ url: "/a", params: { page: 2 } }).catch(other);
    await new Promise(resolve => setTimeout(resolve));
    client.get({ url: "/a", params: { page: 1 } }).catch(() => {});
    expect(await first).toBeInstanceOf(Error);
    expect(other).not.toHaveBeenCalled();
    new AxiosCanceler().removeAllPending();
    expect(isCancel(await first) || (await first).code === AxiosError.ERR_CANCELED).toBe(true);
  });
});
