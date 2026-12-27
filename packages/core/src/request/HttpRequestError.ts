import type { AxiosResponse } from "axios";
import axios from "axios";
import { getFailureMessage } from "../i18n/failureMessage";
import { HttpStatusConstants } from "./constants";

/**
 * Why a request failed
 * 请求失败的原因
 *
 * - `business`: the server answered with a code that means failure 服务器返回的业务状态码表示失败
 * - `http`: the server answered with an error status 服务器返回了错误的 HTTP 状态码
 * - `network`: the server could not be reached 无法连接到服务器
 * - `timeout`: the server took too long 服务器响应超时
 * - `canceled`: the app cancelled it on purpose 应用主动取消
 * - `unknown`: something went wrong before or after the request itself 请求前后的代码发生错误
 */
export type FailureReason = "business" | "http" | "network" | "timeout" | "canceled" | "unknown";

interface HttpRequestErrorDetails {
  code?: number;
  status?: number;
  response?: AxiosResponse;
  cause?: unknown;
}

/**
 * The only error a request rejects with. `message` can be shown to the user as it is.
 * 请求失败时唯一会抛出的错误类型，`message` 可以直接展示给用户。
 */
export class HttpRequestError extends Error {
  readonly reason: FailureReason;
  readonly code?: number;
  readonly status?: number;
  readonly response?: AxiosResponse;

  constructor(message: string, reason: FailureReason, { code, status, response, cause }: HttpRequestErrorDetails = {}) {
    super(message, { cause });
    this.name = "HttpRequestError";
    this.reason = reason;
    this.code = code;
    this.status = status;
    this.response = response;
  }
}

/**
 * Turn whatever was thrown while sending a request into an `HttpRequestError`
 * 将发送请求时抛出的任意错误转换为 `HttpRequestError`
 */
export function toHttpRequestError(error: unknown, locale?: string): HttpRequestError {
  if (error instanceof HttpRequestError) {
    return error;
  }
  if (axios.isCancel(error)) {
    return new HttpRequestError("canceled", "canceled", { cause: error });
  }
  if (!axios.isAxiosError(error)) {
    return new HttpRequestError(getFailureMessage("default", locale), "unknown", { cause: error });
  }
  const { response, code } = error;
  if (response) {
    const { status } = response;
    // The message sent by the server knows more than the status
    // 服务器返回的提示比状态码更具体
    const message = response.data?.message || getFailureMessage(status, locale);
    return new HttpRequestError(message, "http", { code: response.data?.code, status, response, cause: error });
  }
  if (code === "ECONNABORTED" || code === "ETIMEDOUT") {
    return new HttpRequestError(getFailureMessage(HttpStatusConstants.RequestTimeout, locale), "timeout", { cause: error });
  }
  return new HttpRequestError(getFailureMessage("network", locale), "network", { cause: error });
}
