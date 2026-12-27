import type { HttpClient, MessageMode } from "@celeris/core/request";
import type { ApiUsage, DataOverview, LoginParams, LoginResult, ServerPage, UserAnalysis, UserInfo } from "./model";

// Define the API endpoint URLs
// 接口地址
const API = {
  Login: "/auth/login",
  Logout: "/auth/logout",
  PermissionCode: "/auth/permission-code",
  UserInfo: "/user/info",
  Pages: "/menu/list",
  DataOverview: "/dashboard/data-overview",
  UserAnalysis: "/dashboard/user-analysis",
  ApiUsage: "/dashboard/api-usage",
} as const;

export type Api = ReturnType<typeof createApi>;

/**
 * Every endpoint of the server, called through the HTTP client of an app
 * 服务器的所有接口，通过应用的 HTTP 客户端调用
 */
export function createApi(client: HttpClient) {
  return {
    /**
     * Log in with a username and a password. The form shows its own errors.
     * 使用用户名和密码登录，错误由表单自行展示
     */
    login: (params: LoginParams) =>
      client.post<LoginResult>(API.Login, params, { errorMessageMode: "none", shouldSendToken: false }),

    /**
     * End the login on the server
     * 在服务器上结束登录
     */
    logout: () => client.get<void>(API.Logout, { errorMessageMode: "none" }),

    /**
     * Who is logged in, and with which roles
     * 当前登录的用户及其角色
     */
    fetchUserInfo: () => client.get<UserInfo>(API.UserInfo, { errorMessageMode: "none" }),

    /**
     * The permission codes of the user, for the backend permission mode
     * 用户的权限码，用于后端权限模式
     */
    fetchPermissionCodes: (errorMessageMode: MessageMode = "message") =>
      client.get<string[]>(API.PermissionCode, { errorMessageMode }),

    /**
     * The pages the user may open, for the backend permission mode
     * 用户可以打开的页面，用于后端权限模式
     */
    fetchPages: (errorMessageMode: MessageMode = "message") =>
      client.get<ServerPage[]>(API.Pages, { errorMessageMode }),

    queries: createQueries(client),
  };
}

interface QueryContext {
  signal: AbortSignal;
}

/**
 * What the pages show, as plain query objects: `useQuery(queries.dataOverview())` works in every framework.
 * TanStack Query cancels a query when its page is left and repeats it after a failure,
 * so the client itself stays quiet and the app reports what is left in the end.
 * 页面展示的数据，以普通的查询对象表示：任何框架都可以写成 `useQuery(queries.dataOverview())`。
 * 离开页面时 TanStack Query 会取消查询，失败后会自动重试，因此客户端本身不提示，由应用提示最终的错误。
 */
function createQueries(client: HttpClient) {
  function get<T>(url: string) {
    return ({ signal }: QueryContext) => client.get<T>(url, { signal, errorMessageMode: "none" });
  }

  return {
    dataOverview: () => ({ queryKey: ["dashboard", "data-overview"], queryFn: get<DataOverview>(API.DataOverview) }),
    userAnalysis: () => ({ queryKey: ["dashboard", "user-analysis"], queryFn: get<UserAnalysis>(API.UserAnalysis) }),
    apiUsage: () => ({ queryKey: ["dashboard", "api-usage"], queryFn: get<ApiUsage>(API.ApiUsage) }),
  };
}
