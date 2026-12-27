import { fakeUserList } from "../data/auth/fakeUserList";

// Taken from Nitro, which brings its own version of h3
// 类型取自 Nitro，它自带对应版本的 h3
type H3Event = Parameters<typeof getRequestHeader>[0];

/**
 * They stand for whoever asks, so that the demo suits every account
 * 代表当前登录的用户，让演示数据适用于每个账号
 */
export const CURRENT_USER_ID = "{{currentUserId}}";
export const CURRENT_USER_NAME = "{{currentUserName}}";

/**
 * A text in both languages of the app
 * 应用两种语言的文本
 */
export interface LocalizedText {
  zh: string;
  en: string;
}

/**
 * The shape of an answer, where any text may be written in both languages
 * 接口返回的数据结构，其中任意文本都可以写成两种语言
 */
export type Localized<T> = T extends string
  ? T | LocalizedText
  : T extends object
    ? { [Key in keyof T]: Localized<T[Key]> }
    : T;

export function text(zh: string, en: string): LocalizedText {
  return { zh, en };
}

/**
 * Who the data is for
 * 数据的查看者
 */
export interface Viewer {
  id: string;
  fullName: string;
  locale: keyof LocalizedText;
}

/**
 * The success response in the language of the app, about the user who is logged in
 * 按应用的语言和当前登录的用户返回成功响应
 */
export function createLocalizedResponse<T>(event: H3Event, data: Localized<T>) {
  return createSuccessResponse<T>(localize(data, getViewer(event)));
}

/**
 * The error response in the language of the app
 * 按应用的语言返回错误响应
 */
export function createLocalizedErrorResponse(event: H3Event, message: LocalizedText) {
  return createErrorResponse(localize<string>(message, getViewer(event)));
}

function getViewer(event: H3Event): Viewer {
  const token = extractAuthorizationToken(event);
  // The demo can be read without logging in, as the first account
  // 演示数据无需登录即可读取，此时视为第一个账号
  const { id, fullName } = fakeUserList.find(user => user.token === token) ?? fakeUserList[0];
  return { id, fullName, locale: getRequestHeader(event, "accept-language")?.startsWith("zh") ? "zh" : "en" };
}

/**
 * Pick the language and fill in the user, everywhere in the data
 * 在整个数据中选取对应语言的文本，并填入当前用户
 */
export function localize<T>(data: Localized<T>, viewer: Viewer): T {
  if (typeof data === "string") {
    return data.replaceAll(CURRENT_USER_ID, viewer.id).replaceAll(CURRENT_USER_NAME, viewer.fullName) as T;
  }
  if (Array.isArray(data)) {
    // A list of members may name the user twice, once as the current user
    // 成员列表中可能重复包含当前用户，因此需要去重
    return [...new Set(data.map(item => localize(item, viewer)))] as T;
  }
  if (typeof data !== "object" || data === null) {
    return data as T;
  }
  if (isLocalizedText(data)) {
    return localize(data[viewer.locale], viewer) as T;
  }
  return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, localize(value, viewer)])) as T;
}

function isLocalizedText(data: object): data is LocalizedText {
  return "zh" in data && "en" in data;
}
