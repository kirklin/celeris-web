/**
 * The business code inside the response body, next to the HTTP status
 * 响应体中的业务状态码，与 HTTP 状态码相互独立
 */
export enum ResultConstants {
  // The request succeeded
  // 请求成功
  SUCCESS = 0,

  // The request failed, `message` tells why
  // 请求失败，原因见 `message`
  ERROR = -1,

  // The login has timed out
  // 登录超时
  TIMEOUT = 408,
}

/**
 * The HTTP status codes the app reacts to
 * 应用会处理的 HTTP 状态码
 * https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
 */
export enum HttpStatusConstants {
  // The request succeeded.
  // 请求成功。
  OK = 200,

  // The request succeeded and there is nothing to return.
  // 请求成功，没有内容需要返回。
  NoContent = 204,

  // The server could not understand the request.
  // 服务器无法理解该请求。
  BadRequest = 400,

  // The user is not logged in, or the login is no longer valid.
  // 用户未登录，或登录已失效。
  Unauthorized = 401,

  // The user is logged in but may not access the resource.
  // 用户已登录，但无权访问该资源。
  Forbidden = 403,

  // The resource could not be found.
  // 资源不存在。
  NotFound = 404,

  // The resource does not support this request method.
  // 资源不支持该请求方法。
  MethodNotAllowed = 405,

  // The request took too long.
  // 请求超时。
  RequestTimeout = 408,

  // The server ran into an unexpected problem.
  // 服务器遇到意外情况。
  InternalServerError = 500,

  // The gateway received an invalid response from the server behind it.
  // 网关从上游服务器收到无效响应。
  BadGateway = 502,

  // The server is overloaded or under maintenance.
  // 服务器过载或正在维护。
  ServiceUnavailable = 503,

  // The gateway did not receive a response in time from the server behind it.
  // 网关未能及时从上游服务器收到响应。
  GatewayTimeout = 504,
}
