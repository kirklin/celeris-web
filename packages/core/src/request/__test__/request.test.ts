import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import type { HttpClientOptions } from "../types";
import { QueryClient } from "@tanstack/query-core";
import { AxiosError } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createHttpClient } from "../createHttpClient";
import { HttpRequestError } from "../HttpRequestError";
import { REQUEST_QUERY_DEFAULTS } from "../queryDefaults";

interface Reply {
  status?: number;
  data?: unknown;
  code?: string;
}

const onError = vi.fn();
const onSuccess = vi.fn();
const onSessionExpired = vi.fn();

function createClient(replies: Reply[], options: HttpClientOptions = {}) {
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
  const client = createHttpClient({ adapter, apiUrl: "/api", getToken: () => "token-1", onError, onSuccess, onSessionExpired, ...options });
  return { client, sent };
}

const ok = { data: { code: 0, data: null } };

beforeEach(() => {
  vi.clearAllMocks();
});

describe("responses", () => {
  it("returns the data of a successful response", async () => {
    const { client } = createClient([{ data: { code: 0, data: [1, 2], message: "ok" } }]);
    await expect(client.get("/list")).resolves.toEqual([1, 2]);
    expect(onError).not.toHaveBeenCalled();
    expect(onSuccess).toHaveBeenCalledWith("ok", "none");
  });

  it("rejects a business failure and shows its message once", async () => {
    const { client } = createClient([{ data: { code: -1, message: "Wrong password" } }]);
    const error = await client.post("/login").catch(e => e);
    expect(error).toBeInstanceOf(HttpRequestError);
    expect(error).toMatchObject({ message: "Wrong password", reason: "business", code: -1 });
    expect(onError).toHaveBeenCalledExactlyOnceWith("Wrong password", "message");
  });

  it("treats 204 as a success without data", async () => {
    const { client } = createClient([{ status: 204 }]);
    await expect(client.delete("/item")).resolves.toBeUndefined();
  });

  it("returns the body as it is when asked to", async () => {
    const { client } = createClient([{ data: "plain text" }]);
    await expect(client.get("/file", { shouldReturnRawBody: true })).resolves.toBe("plain text");
  });
});

describe("failures", () => {
  it.each([
    ["the status 401", { status: 401 }],
    ["the code 401", { data: { code: 401 } }],
    ["the code 408", { data: { code: 408, message: "" } }],
  ])("ends the session on %s", async (_name, reply) => {
    const { client } = createClient([reply]);
    await expect(client.get("/me")).rejects.toBeInstanceOf(HttpRequestError);
    expect(onSessionExpired).toHaveBeenCalledOnce();
  });

  it("explains a status the server sent without a message", async () => {
    const { client } = createClient([{ status: 401 }]);
    await expect(client.get("/me")).rejects.toMatchObject({ reason: "http", status: 401 });
    expect(onError).toHaveBeenCalledWith("Your session has expired. Log in again.", "message");
  });

  it("prefers the message sent by the server", async () => {
    const { client } = createClient([{ status: 400, data: { message: "Name is taken" } }]);
    await expect(client.post("/item")).rejects.toThrow("Name is taken");
    expect(onSessionExpired).not.toHaveBeenCalled();
  });

  it("follows the current language", async () => {
    const { client } = createClient([{ status: 403 }], { getLocale: () => "zh" });
    await expect(client.post("/item")).rejects.toThrow("你没有访问权限");
  });

  it.each([
    ["network", "ERR_NETWORK"],
    ["timeout", "ECONNABORTED"],
  ])("tells %s failures apart", async (reason, code) => {
    const { client } = createClient([{ code }]);
    await expect(client.get("/list")).rejects.toMatchObject({ reason });
  });
});

describe("request options", () => {
  it("asks for the language of the app, also after it changed", async () => {
    let locale = "zh";
    const { client, sent } = createClient([ok], { getLocale: () => locale });
    await client.get("/list");
    locale = "en";
    await client.get("/list");
    expect(sent.map(({ headers }) => headers["Accept-Language"])).toEqual(["zh", "en"]);
  });

  it("lets a single request leave out the token", async () => {
    const { client, sent } = createClient([ok]);
    await client.get("/a");
    await client.get("/b", { shouldSendToken: false });
    expect(sent[0].headers.Authorization).toBe("token-1");
    expect(sent[1].headers.Authorization).toBeUndefined();
  });

  it("puts the authentication scheme in front of the token", async () => {
    const { client, sent } = createClient([ok], { authenticationScheme: "Bearer" });
    await client.get("/a");
    expect(sent[0].headers.Authorization).toBe("Bearer token-1");
  });

  it("accepts a function as apiUrl and joins the prefix", async () => {
    const { client, sent } = createClient([ok], { apiUrl: () => "/v2", urlPrefix: "/admin" });
    await client.get("/a");
    expect(sent[0].url).toBe("/v2/admin/a");
  });

  it("adds a timestamp to GET requests only", async () => {
    const { client, sent } = createClient([ok]);
    await client.get("/a", { params: { page: 1 } });
    await client.get("/a", { shouldJoinTime: false });
    await client.post("/a", { page: 1 });
    expect(sent[0].params).toEqual({ page: 1, _t: expect.any(Number) });
    expect(sent[1].params).toBeUndefined();
    expect(sent[2].params).toBeUndefined();
    expect(sent[2].data).toBe("{\"page\":1}");
  });

  it("uploads a file together with its parameters", async () => {
    const { client, sent } = createClient([ok]);
    await client.upload("/avatar", { file: new Blob(["a"]), fieldName: "avatar", fileName: "a.png", data: { id: "1", tags: ["x", "y"] } });
    const form = sent[0].data as FormData;
    expect((form.get("avatar") as File).name).toBe("a.png");
    expect(form.get("id")).toBe("1");
    expect(form.getAll("tags[]")).toEqual(["x", "y"]);
  });
});

describe("with TanStack Query", () => {
  function createQueryClient() {
    return new QueryClient({ defaultOptions: { queries: { ...REQUEST_QUERY_DEFAULTS, retryDelay: 1 } } });
  }

  it("retries until the request succeeds", async () => {
    const { client, sent } = createClient([{ code: "ERR_NETWORK" }, { status: 503 }, { data: { code: 0, data: "ok" } }]);
    await expect(createQueryClient().fetchQuery({ queryKey: ["list"], queryFn: () => client.get("/list"), ...REQUEST_QUERY_DEFAULTS, retryDelay: 1 })).resolves.toBe("ok");
    expect(sent).toHaveLength(3);
  });

  it("gives up after three retries", async () => {
    const { client, sent } = createClient([{ code: "ERR_NETWORK" }]);
    await expect(createQueryClient().fetchQuery({ queryKey: ["list"], queryFn: () => client.get("/list"), ...REQUEST_QUERY_DEFAULTS, retryDelay: 1 })).rejects.toThrow();
    expect(sent).toHaveLength(4);
  });

  it.each([
    ["a client error", { status: 404 }],
    ["a timeout", { code: "ECONNABORTED" }],
    ["a business failure", { data: { code: -1 } }],
  ])("never repeats %s", async (_name, reply) => {
    const { client, sent } = createClient([reply]);
    await expect(createQueryClient().fetchQuery({ queryKey: ["item"], queryFn: () => client.get("/item"), ...REQUEST_QUERY_DEFAULTS })).rejects.toThrow();
    expect(sent).toHaveLength(1);
  });

  it("cancels the request together with the query, without telling the user", async () => {
    const adapter: AxiosAdapter = config => new Promise((_resolve, reject) => {
      config.signal?.addEventListener?.("abort", () => reject(new AxiosError("canceled", AxiosError.ERR_CANCELED, config)));
    });
    const { client } = createClient([], { adapter });
    const onRejected = vi.fn();
    const queryClient = createQueryClient();
    queryClient.fetchQuery({ queryKey: ["slow"], queryFn: ({ signal }) => client.get("/slow", { signal }).catch(onRejected) }).catch(() => {});
    await new Promise(resolve => setTimeout(resolve));
    await queryClient.cancelQueries({ queryKey: ["slow"] });
    await vi.waitFor(() => expect(onRejected).toHaveBeenCalledOnce());
    expect(onRejected.mock.calls[0][0]).toMatchObject({ reason: "canceled" });
    expect(onError).not.toHaveBeenCalled();
  });
});
