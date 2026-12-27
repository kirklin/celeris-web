import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import type { CreateAxiosOptions } from "./axiosTransform";
import type { RequestOptions, RequestResult } from "./types";
import { RequestConstants } from "@celeris/constants";
import { cloneDeep, deepMerge } from "@celeris/utils";
import axios from "axios";
import { AxiosCanceler } from "./axiosCancel";

export class HttpClient {
  private instance: AxiosInstance;
  private options: CreateAxiosOptions;
  private readonly canceler = new AxiosCanceler();

  constructor(options: CreateAxiosOptions) {
    this.options = options;
    this.instance = axios.create(options);
    this.setupInterceptors();
  }

  /**
   * 获取 Axios 实例
   */
  public getAxiosInstance(): AxiosInstance {
    return this.instance;
  }

  private getTransform() {
    const { transform } = this.options;
    return transform;
  }

  /**
   * @description: Reconfigure axios
   */
  configAxios(config: CreateAxiosOptions) {
    this.options = config;
    this.instance = axios.create(config);
    this.setupInterceptors();
  }

  /**
   * @description: Set general header
   */
  setHeader(headers: any): void {
    if (!this.instance) {
      return;
    }
    Object.assign(this.instance.defaults.headers, headers);
  }

  /**
   * 设置请求/响应拦截器
   */
  private setupInterceptors() {
    const { instance, options: { transform } } = this;
    if (!transform) {
      return;
    }

    // 请求拦截器
    instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Options passed to a single request win over the ones of the instance
        // 单个请求传入的选项优先于实例的选项
        const requestOptions = (config as CreateAxiosOptions).requestOptions ?? this.options.requestOptions;
        this.canceler.addPending(config, !(requestOptions?.shouldIgnoreAbortController ?? true));

        if (transform.requestInterceptors) {
          return transform.requestInterceptors(config, { ...this.options, requestOptions }) || config;
        }
        return config;
      },
      (error: Error) => {
        if (transform.requestInterceptorsError) {
          return transform.requestInterceptorsError(error);
        }
        return Promise.reject(error);
      },
    );

    // 响应拦截器
    instance.interceptors.response.use(
      (response: AxiosResponse) => {
        this.canceler.removePending(response.config);
        if (transform.responseInterceptors) {
          return transform.responseInterceptors(response) || response;
        }
        return response;
      },
      (error: Error) => {
        this.canceler.removePending((error as AxiosError).config);
        if (transform.responseInterceptorsError) {
          return transform.responseInterceptorsError(error, instance);
        }
        return Promise.reject(error);
      },
    );
  }

  get<T = any>(
    config: AxiosRequestConfig,
    options?: RequestOptions,
  ): Promise<T> {
    return this.request({ ...config, method: RequestConstants.GET }, options);
  }

  post<T = any>(
    config: AxiosRequestConfig,
    options?: RequestOptions,
  ): Promise<T> {
    return this.request({ ...config, method: RequestConstants.POST }, options);
  }

  put<T = any>(
    config: AxiosRequestConfig,
    options?: RequestOptions,
  ): Promise<T> {
    return this.request({ ...config, method: RequestConstants.PUT }, options);
  }

  delete<T = any>(
    config: AxiosRequestConfig,
    options?: RequestOptions,
  ): Promise<T> {
    return this.request({ ...config, method: RequestConstants.DELETE }, options);
  }

  request<T = any>(
    config: AxiosRequestConfig,
    options?: RequestOptions,
  ): Promise<T> {
    let conf: CreateAxiosOptions = cloneDeep(config);
    const transform = this.getTransform() || {};

    const { requestOptions } = this.options;

    const opt: RequestOptions = deepMerge(requestOptions, options || {});

    if (transform.beforeRequest) {
      conf = transform.beforeRequest(conf, opt);
    }
    conf.requestOptions = opt;

    return this.instance
      .request<any, AxiosResponse<RequestResult>>(conf)
      .then(
        res => transform.afterResponse ? transform.afterResponse(res, opt) : res,
        (error: Error) => {
          throw transform.onRequestError ? transform.onRequestError(error, opt) : error;
        },
      );
  }
}
