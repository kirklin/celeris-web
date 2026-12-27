import type { AxiosRequestConfig } from "axios";

// Every request in flight, so that all of them can be cancelled at once
// 所有进行中的请求，便于一次性取消
const pendingRequests = new Map<unknown, { key: string; controller: AbortController }>();

function getRequestKey({ method, url, params, data }: AxiosRequestConfig): string {
  return [method, url, JSON.stringify(params), typeof data === "string" ? data : JSON.stringify(data)].join("&");
}

export class AxiosCanceler {
  /**
   * 登记请求；`shouldCancelDuplicates` 为 true 时先取消相同的请求
   * Track a request, cancelling identical ones first when `shouldCancelDuplicates` is true
   */
  public addPending(config: AxiosRequestConfig, shouldCancelDuplicates = false): void {
    if (config.signal) {
      // The caller controls the cancellation of this request
      // 由调用方自行控制取消
      return;
    }
    const key = getRequestKey(config);
    if (shouldCancelDuplicates) {
      pendingRequests.forEach((pending, signal) => {
        if (pending.key === key) {
          pending.controller.abort();
          pendingRequests.delete(signal);
        }
      });
    }
    const controller = new AbortController();
    config.signal = controller.signal;
    pendingRequests.set(controller.signal, { key, controller });
  }

  /**
   * 请求结束后移除登记，不会取消请求
   * Stop tracking a finished request, without cancelling it
   */
  public removePending(config?: AxiosRequestConfig): void {
    if (config?.signal && pendingRequests.delete(config.signal)) {
      config.signal = undefined;
    }
  }

  /**
   * 取消所有进行中的请求
   * Cancel every request in flight
   */
  public removeAllPending(): void {
    pendingRequests.forEach(({ controller }) => controller.abort());
    this.reset();
  }

  public reset(): void {
    pendingRequests.clear();
  }
}
