import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import type { AxiosTransform, CreateAxiosOptions } from "../../axiosTransform";
import type { RequestOptions, RequestResult } from "../../types";
import { HttpStatusConstants, RequestConstants, ResultConstants } from "@celeris/constants";
import { isEmpty, isString } from "@celeris/utils";
import axios from "axios";
import { HttpRequestConfiguration } from "../../../requestConfiguration";
import { HttpRequestError } from "../../HttpRequestError";
import { getFailureMessage } from "../../statusMessage";
import { formatRequestDate, joinTimestamp, setObjToUrlParams } from "../../utils";

const RETRYABLE_STATUS: number[] = [
  HttpStatusConstants.BadGateway,
  HttpStatusConstants.ServiceUnavailable,
  HttpStatusConstants.GatewayTimeout,
];

type RetriableConfig = InternalAxiosRequestConfig & { requestOptions?: RequestOptions; retriedCount?: number };

/**
 * Only GET is safe to repeat. A timed out request has already kept the user waiting, so it is not repeated either
 * 只有 GET 可以安全重发。超时的请求已经让用户等了很久，也不再重发
 */
function isRetryable(error: AxiosError): boolean {
  if (axios.isCancel(error) || error.config?.method?.toUpperCase() !== RequestConstants.GET) {
    return false;
  }
  return error.response ? RETRYABLE_STATUS.includes(error.response.status) : error.code === "ERR_NETWORK";
}

export const defaultTransform: AxiosTransform = {
  /**
   * A function that is called before a request is sent. It can modify the request configuration as needed.
   * 在发送请求之前调用的函数。它可以根据需要修改请求配置。
   */
  beforeRequest(config: AxiosRequestConfig, options: RequestOptions): AxiosRequestConfig {
    const { apiUrl, shouldJoinPrefix, shouldJoinParamsToUrl, shouldFormatDate, shouldJoinTime = true, urlPrefix } = options;

    if (shouldJoinPrefix) {
      config.url = `${urlPrefix ?? ""}${config.url ?? ""}`;
    }

    const baseUrl = typeof apiUrl === "function" ? apiUrl() : apiUrl;
    if (baseUrl) {
      config.url = `${baseUrl}${config.url ?? ""}`;
    }
    const params = config.params || {};
    const data = config.data || false;
    // Format date in request data if shouldFormatDate is true
    shouldFormatDate && data && !isString(data) && formatRequestDate(data);

    if (config.method?.toUpperCase() === RequestConstants.GET) {
      if (!isString(params)) {
        shouldFormatDate && formatRequestDate(params);
        // Add timestamp parameter to GET requests to avoid caching
        // 给 get 请求加上时间戳参数，避免从缓存中拿数据。
        config.params = { ...params, ...joinTimestamp(shouldJoinTime, false) };
      } else {
        // Support REST style
        // 兼容restful风格
        config.url = `${config.url ?? ""}${params}${joinTimestamp(shouldJoinTime, true)}`;
        config.params = undefined;
      }
    } else {
      if (!isString(params)) {
        shouldFormatDate && formatRequestDate(params);
        // Append params and data to request configuration if they exist
        if (
          Reflect.has(config, "data")
          && config.data
          && (Object.keys(config.data).length > 0 || config.data instanceof FormData)
        ) {
          config.data = data;
          config.params = params;
        } else {
          // If data is not provided for non-GET requests, treat params as data
          // 非GET请求如果没有提供data，则将params视为data
          config.data = params;
          config.params = undefined;
        }

        // Append params and data to url query parameters if shouldJoinParamsToUrl is true
        if (shouldJoinParamsToUrl) {
          config.url = setObjToUrlParams(
            config.url as string,
            Object.assign({}, config.params, config.data),
          );
        }
      } else {
        // Support REST style
        // 兼容restful风格
        config.url = `${config.url ?? ""}${params}`;
        config.params = undefined;
      }
    }
    return config;
  },

  /**
   * A function that is called after a response is received. It can transform the response data as needed.
   * 在接收到响应后调用的函数。它可以根据需要转换响应数据。
   */
  afterResponse(response: AxiosResponse | AxiosResponse<RequestResult>, options: RequestOptions): any {
    if (options.shouldReturnNativeResponseHeaders) {
      return response;
    }
    if (!options.shouldTransformResponse) {
      return response.data;
    }
    const responseData = response.data;

    if (response.status === HttpStatusConstants.NoContent) {
      return undefined;
    }
    if (!responseData) {
      const failure = getFailureMessage();
      HttpRequestConfiguration.errorMessageHandler(failure, options.errorMessageMode);
      throw new HttpRequestError(failure, undefined, response);
    }

    // Depending on the project, you may need to adjust the logic here
    // 根据项目的不同，您可能需要调整这里的逻辑
    const { code, data: _data, message } = responseData;
    const isSuccessful = responseData && Reflect.has(responseData, "code") && code === ResultConstants.SUCCESS;

    if (isSuccessful) {
      let successMessage = message;

      if (isEmpty(successMessage)) {
        successMessage = "Operation success";
      }
      HttpRequestConfiguration.successMessageHandler(successMessage, options.successMessageMode);
      return _data;
    }
    const failure = message || getFailureMessage(code);
    HttpRequestConfiguration.errorMessageHandler(failure, options.errorMessageMode);
    if (code === ResultConstants.TIMEOUT) {
      HttpRequestConfiguration.timeoutHandler();
    } else if (code === HttpStatusConstants.Unauthorized) {
      HttpRequestConfiguration.unauthorizedHandler();
    }
    throw new HttpRequestError(failure, code, response);
  },

  /**
   * A function that is called when an error occurs during the request. It can handle the error as needed.
   * 在请求期间发生错误时调用的函数。它可以根据需要处理错误。
   */
  onRequestError(error: Error, options: RequestOptions): Error {
    // The app cancelled it on purpose, there is nothing to tell the user
    // 应用主动取消的请求，无需提示用户
    if (axios.isCancel(error)) {
      return error;
    }
    if (axios.isAxiosError(error)) {
      const { response, code } = error;
      const isTimeout = code === "ECONNABORTED" || code === "ETIMEDOUT";
      error.message = response
        ? response.data?.message || getFailureMessage(response.status)
        : getFailureMessage(isTimeout ? HttpStatusConstants.RequestTimeout : "network");
    }
    HttpRequestConfiguration.errorMessageHandler(error.message, options.errorMessageMode);
    if (axios.isAxiosError(error) && error.response?.status === HttpStatusConstants.Unauthorized) {
      HttpRequestConfiguration.unauthorizedHandler();
    }
    return error;
  },

  /**
   * A function that is called before a request interceptors is executed. It can modify the request configuration as needed.
   * 在执行请求拦截器之前调用的函数，可以根据需要修改请求配置。
   */
  requestInterceptors(config: InternalAxiosRequestConfig, options: CreateAxiosOptions): InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig> {
    const token = HttpRequestConfiguration.getToken();
    if (token && options.requestOptions?.shouldSendTokenInHeader) {
      config.headers.Authorization = options.authenticationScheme ? `${options.authenticationScheme} ${<string>token}` : <string>token;
    }
    return config;
  },

  /**
   * A function that is called after a response interceptors is executed. It can transform the response data as needed.
   * 在执行响应拦截器之后调用的函数，可以根据需要转换响应数据。
   */
  responseInterceptors(response: AxiosResponse): AxiosResponse | Promise<AxiosResponse> {
    return response;
  },

  /**
   * A function that is called when an error occurs during the request interceptors. It can handle the error as needed.
   * 在执行请求拦截器时发生错误时调用的函数，可以根据需要处理错误。
   */
  requestInterceptorsError(error: Error): any {
    return Promise.reject(error);
  },

  /**
   * A function that is called when an error occurs during the response interceptors. It can handle the error as needed.
   * 在执行响应拦截器时发生错误时调用的函数，可以根据需要处理错误。
   */
  async responseInterceptorsError(error: Error, axiosInstance: AxiosInstance): Promise<AxiosResponse> {
    const config = (error as AxiosError).config as RetriableConfig | undefined;
    const retryOptions = config?.requestOptions?.retryOptions;
    const retriedCount = config?.retriedCount ?? 0;
    if (!config || !retryOptions?.shouldRetry || retriedCount >= retryOptions.retryCount || !isRetryable(error as AxiosError)) {
      throw error;
    }
    await new Promise(resolve => setTimeout(resolve, retryOptions.retryWaitTime));
    return axiosInstance.request({ ...config, retriedCount: retriedCount + 1 } as RetriableConfig);
  },

};
