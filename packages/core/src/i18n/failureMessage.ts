import { HttpStatusConstants } from "../request/constants";

type FailureKind = number | "network" | "default";
type FailureMessages = Partial<Record<FailureKind, string>> & Record<"network" | "default", string>;

const messages: Record<"en" | "zh", FailureMessages> = {
  en: {
    [HttpStatusConstants.Unauthorized]: "Your session has expired. Log in again.",
    [HttpStatusConstants.Forbidden]: "You don’t have access to this.",
    [HttpStatusConstants.NotFound]: "This doesn’t exist.",
    [HttpStatusConstants.MethodNotAllowed]: "This request method isn’t supported.",
    [HttpStatusConstants.RequestTimeout]: "The request timed out. Try again.",
    [HttpStatusConstants.InternalServerError]: "The server ran into a problem. Try again.",
    [HttpStatusConstants.BadGateway]: "Bad gateway. Try again.",
    [HttpStatusConstants.ServiceUnavailable]: "The service is unavailable right now. Try again later.",
    [HttpStatusConstants.GatewayTimeout]: "The gateway timed out. Try again.",
    network: "You’re offline or the server can’t be reached. Try again.",
    default: "Something went wrong. Try again.",
  },
  zh: {
    [HttpStatusConstants.Unauthorized]: "登录已失效，请重新登录",
    [HttpStatusConstants.Forbidden]: "你没有访问权限",
    [HttpStatusConstants.NotFound]: "请求的内容不存在",
    [HttpStatusConstants.MethodNotAllowed]: "暂不支持该请求方式",
    [HttpStatusConstants.RequestTimeout]: "请求超时，请稍后重试",
    [HttpStatusConstants.InternalServerError]: "服务器发生错误，请稍后重试",
    [HttpStatusConstants.BadGateway]: "网关异常，请稍后重试",
    [HttpStatusConstants.ServiceUnavailable]: "服务暂不可用，请稍后重试",
    [HttpStatusConstants.GatewayTimeout]: "网关超时，请稍后重试",
    network: "网络异常，请稍后重试",
    default: "请求失败，请稍后重试",
  },
};

/**
 * The text shown to the user when a request fails
 * 请求失败时展示给用户的文字
 *
 * @param kind An HTTP status, or `network` when the server never answered HTTP 状态码，服务器没有响应时为 `network`
 * @param locale The language of the text 文字使用的语言
 */
export function getFailureMessage(kind: FailureKind = "default", locale = "en"): string {
  const table = locale.toLowerCase().startsWith("zh") ? messages.zh : messages.en;
  return table[kind] ?? table.default;
}
