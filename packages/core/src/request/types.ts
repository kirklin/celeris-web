import type { AxiosAdapter } from "axios";
import type { Recordable } from "../utils/types";

/**
 * How the user is told about the result of a request
 * 以何种方式将请求结果告知用户
 */
export type MessageMode = "none" | "dialog" | "message" | "notification";

/**
 * The shape every endpoint answers with
 * 所有接口统一的响应结构
 */
export interface RequestResult<T = unknown> {
  /**
   * Business code, see `ResultConstants`
   * 业务状态码，见 `ResultConstants`
   */
  code: number;
  /**
   * Result data
   * 返回的数据
   */
  data: T;
  /**
   * Result message
   * 提示信息
   */
  message?: string;
  /**
   * Result type
   * 结果类型
   */
  type?: "success" | "error" | "warning";
}

export interface HttpClientOptions {
  /**
   * Interface address. A function is called for every request
   * 接口地址，传入函数时每次请求都会调用
   */
  apiUrl?: string | (() => string);
  /**
   * Request path to prefix to the URL
   * 接口路径前缀
   */
  urlPrefix?: string;
  /**
   * Time in milliseconds after which a request is given up
   * 请求超时时间，单位为毫秒
   */
  timeout?: number;
  /**
   * Authentication scheme to be used, e.g., 'Bearer'
   * 鉴权方案，例如 'Bearer'
   */
  authenticationScheme?: string;
  /**
   * The token of the current user, sent with every request
   * 当前用户的令牌，随每个请求发送
   */
  getToken?: () => string | null | undefined;
  /**
   * The current language, used for error messages the server did not send
   * 当前语言，用于服务器没有返回提示时的错误文字
   */
  getLocale?: () => string;
  /**
   * Shows a failure to the user
   * 将失败信息展示给用户
   */
  onError?: (message: string, mode: MessageMode) => void;
  /**
   * Shows a success to the user
   * 将成功信息展示给用户
   */
  onSuccess?: (message: string, mode: MessageMode) => void;
  /**
   * The server no longer accepts the login
   * 服务器不再接受当前登录
   */
  onSessionExpired?: () => void;
  /**
   * Replaces the network layer, used by tests
   * 替换网络层，供测试使用
   */
  adapter?: AxiosAdapter;
}

export interface RequestOptions {
  /**
   * Parameters in the URL
   * URL 中的参数
   */
  params?: Recordable;
  /**
   * Additional request headers
   * 额外的请求头
   */
  headers?: Record<string, string>;
  /**
   * Cancels the request, TanStack Query passes one to every query
   * 用于取消请求，TanStack Query 会为每个查询传入
   */
  signal?: AbortSignal;
  /**
   * Overrides the timeout of the client
   * 覆盖客户端的超时时间
   */
  timeout?: number;
  /**
   * Type of error message prompt, `message` by default
   * 错误提示的类型，默认为 `message`
   */
  errorMessageMode?: MessageMode;
  /**
   * Type of success message prompt, `none` by default
   * 成功提示的类型，默认为 `none`
   */
  successMessageMode?: MessageMode;
  /**
   * Whether to add a timestamp to GET requests so that they never come from the browser cache, on by default
   * 是否为 GET 请求加上时间戳，避免从浏览器缓存中取数据，默认开启
   */
  shouldJoinTime?: boolean;
  /**
   * Whether to send the token, on by default
   * 是否携带令牌，默认开启
   */
  shouldSendToken?: boolean;
  /**
   * Whether to return the response body as it is, for endpoints that do not answer with `RequestResult`
   * 是否原样返回响应体，用于不遵循 `RequestResult` 结构的接口
   */
  shouldReturnRawBody?: boolean;
}

// Parameters for multipart/form-data file uploads
// 上传文件（multipart/form-data）的参数
export interface UploadFileParams {
  /**
   * The file to upload
   * 要上传的文件
   */
  file: File | Blob;
  /**
   * Field name for the file in the request
   * 文件在请求中的字段名
   */
  fieldName?: string;
  /**
   * The name to use for the file in the request
   * 文件在请求中的名称
   */
  fileName?: string;
  /**
   * Other parameters to include in the request
   * 随请求一起发送的其他参数
   */
  data?: Recordable;
}
