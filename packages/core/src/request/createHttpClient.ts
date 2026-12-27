import type { AxiosRequestConfig, AxiosResponse } from "axios";
import type { HttpClientOptions, RequestOptions, RequestResult, UploadFileParams } from "./types";
import axios from "axios";
import { getFailureMessage } from "../i18n/failureMessage";
import { HttpStatusConstants, ResultConstants } from "./constants";
import { HttpRequestError, toHttpRequestError } from "./HttpRequestError";

const DEFAULT_TIMEOUT = 10 * 1000;

export type HttpClient = ReturnType<typeof createHttpClient>;

/**
 * Create the client every endpoint of an app is called with.
 * It unwraps the response, turns every failure into an `HttpRequestError` and reports it once.
 * 创建应用调用所有接口时使用的客户端。
 * 它会取出响应中的数据，将所有失败统一为 `HttpRequestError`，并且只上报一次。
 */
export function createHttpClient(clientOptions: HttpClientOptions = {}) {
  const {
    apiUrl = "",
    urlPrefix = "",
    timeout = DEFAULT_TIMEOUT,
    authenticationScheme,
    adapter,
    getToken = () => undefined,
    getLocale = () => "en",
    onError = () => {},
    onSuccess = () => {},
    onSessionExpired = () => {},
  } = clientOptions;

  const instance = axios.create({ timeout, ...(adapter ? { adapter } : {}) });

  /**
   * Send a request and return the data of its response
   * 发送请求并返回响应中的数据
   */
  async function send<T>(config: AxiosRequestConfig, options: RequestOptions = {}): Promise<T> {
    const { errorMessageMode = "message", successMessageMode = "none", shouldReturnRawBody = false } = options;
    try {
      const response = await instance.request(createRequestConfig(config, options));
      if (shouldReturnRawBody) {
        return response.data;
      }
      const { data, message } = unwrapResponse<T>(response, getLocale());
      if (message) {
        onSuccess(message, successMessageMode);
      }
      return data;
    } catch (cause) {
      const error = toHttpRequestError(cause, getLocale());
      // The app cancelled it on purpose, there is nothing to tell the user
      // 应用主动取消的请求，无需提示用户
      if (error.reason !== "canceled") {
        onError(error.message, errorMessageMode);
      }
      if (isSessionExpired(error)) {
        onSessionExpired();
      }
      throw error;
    }
  }

  /**
   * Add the address, the token and the timestamp to a request
   * 为请求补充地址、令牌和时间戳
   */
  function createRequestConfig(config: AxiosRequestConfig, options: RequestOptions): AxiosRequestConfig {
    const { params, headers, signal, shouldJoinTime = true, shouldSendToken = true } = options;
    const token = shouldSendToken && getToken();
    const isGet = config.method === "GET";

    return {
      ...config,
      url: `${typeof apiUrl === "function" ? apiUrl() : apiUrl}${urlPrefix}${config.url ?? ""}`,
      params: isGet && shouldJoinTime ? { ...params, _t: Date.now() } : params,
      headers: {
        // The server answers in the language of the app, not in the one of the browser
        // 服务器按应用的语言返回内容，而不是浏览器的语言
        "Accept-Language": getLocale(),
        ...(token ? { Authorization: authenticationScheme ? `${authenticationScheme} ${token}` : token } : {}),
        ...headers,
      },
      signal,
      ...(options.timeout === undefined ? {} : { timeout: options.timeout }),
    };
  }

  return {
    get: <T = unknown>(url: string, options?: RequestOptions) => send<T>({ url, method: "GET" }, options),
    post: <T = unknown>(url: string, data?: unknown, options?: RequestOptions) => send<T>({ url, data, method: "POST" }, options),
    put: <T = unknown>(url: string, data?: unknown, options?: RequestOptions) => send<T>({ url, data, method: "PUT" }, options),
    patch: <T = unknown>(url: string, data?: unknown, options?: RequestOptions) => send<T>({ url, data, method: "PATCH" }, options),
    delete: <T = unknown>(url: string, options?: RequestOptions) => send<T>({ url, method: "DELETE" }, options),
    upload: <T = unknown>(url: string, file: UploadFileParams, options?: RequestOptions) => send<T>({ url, data: createFormData(file), method: "POST" }, options),
  };
}

/**
 * Take the data out of a response, or throw when its code means failure
 * 取出响应中的数据；业务状态码表示失败时抛出错误
 */
function unwrapResponse<T>(response: AxiosResponse<RequestResult<T> | undefined>, locale: string): { data: T; message?: string } {
  const { status, data: body } = response;
  if (status === HttpStatusConstants.NoContent) {
    return { data: undefined as T };
  }
  if (!body) {
    throw new HttpRequestError(getFailureMessage("default", locale), "business", { status, response });
  }

  // Depending on the project, you may need to adjust the logic here
  // 根据项目的不同，您可能需要调整这里的逻辑
  const { code, data, message } = body;
  if (code !== ResultConstants.SUCCESS) {
    throw new HttpRequestError(message || getFailureMessage(code, locale), "business", { code, status, response });
  }
  return { data, message };
}

/**
 * The login can end in two ways: the HTTP status says so, or the business code does
 * 登录失效有两种表现：HTTP 状态码或业务状态码
 */
function isSessionExpired({ status, code }: HttpRequestError): boolean {
  return status === HttpStatusConstants.Unauthorized
    || code === HttpStatusConstants.Unauthorized
    || code === ResultConstants.TIMEOUT;
}

/**
 * Put a file and the parameters sent with it into a form
 * 将文件和随之发送的参数放入表单
 */
function createFormData({ file, fieldName = "file", fileName, data = {} }: UploadFileParams): FormData {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(item => formData.append(`${key}[]`, item));
    } else {
      formData.append(key, value);
    }
  });
  if (fileName === undefined) {
    formData.append(fieldName, file);
  } else {
    formData.append(fieldName, file, fileName);
  }
  return formData;
}
