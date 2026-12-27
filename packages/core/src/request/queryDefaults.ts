import { HttpStatusConstants } from "./constants";
import { HttpRequestError } from "./HttpRequestError";

const MAX_RETRIES = 3;
const RETRYABLE_STATUS: (number | undefined)[] = [
  HttpStatusConstants.BadGateway,
  HttpStatusConstants.ServiceUnavailable,
  HttpStatusConstants.GatewayTimeout,
];

/**
 * Whether TanStack Query should send a failed query again.
 * Only failures that may go away by themselves are repeated. A timed out request has already kept the user waiting, so it is not repeated.
 * TanStack Query 是否应重新发送失败的查询。
 * 只重试可能自行恢复的失败。超时的请求已经让用户等了很久，不再重试。
 */
export function shouldRetryRequest(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES || !(error instanceof HttpRequestError)) {
    return false;
  }
  return error.reason === "network" || (error.reason === "http" && RETRYABLE_STATUS.includes(error.status));
}

/**
 * Wait a little longer before every retry: 200 ms, 400 ms, 800 ms
 * 每次重试前等待的时间逐渐变长：200 毫秒、400 毫秒、800 毫秒
 */
export function getRetryDelay(failureCount: number): number {
  return 200 * 2 ** failureCount;
}

/**
 * The defaults for `new QueryClient({ defaultOptions: { queries } })`, the same in every framework
 * 传给 `new QueryClient({ defaultOptions: { queries } })` 的默认配置，各框架通用
 */
export const REQUEST_QUERY_DEFAULTS = {
  retry: shouldRetryRequest,
  retryDelay: getRetryDelay,
};
