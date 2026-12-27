import type { AxiosResponse } from "axios";

/**
 * The server answered, but with a business code that means failure
 * 服务器有响应，但业务状态码表示失败
 */
export class HttpRequestError extends Error {
  readonly code?: number;
  readonly response?: AxiosResponse;

  constructor(message: string, code?: number, response?: AxiosResponse) {
    super(message);
    this.name = "HttpRequestError";
    this.code = code;
    this.response = response;
  }
}
