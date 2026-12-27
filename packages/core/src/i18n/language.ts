export const LOCALES_STORE_KEY = "LOCALES__STORE__KEY";

/**
 * The language the visitor chose last time
 * 访问者上次选择的语言
 */
export function getSavedLocale(): string | undefined {
  return localStorage.getItem(LOCALES_STORE_KEY) ?? undefined;
}

export function saveLocale(locale: string): void {
  localStorage.setItem(LOCALES_STORE_KEY, locale);
}

/**
 * Pick the language to start with: the one chosen before, else the first one of the browser the app has texts for
 * 选择初始语言：优先使用之前选择的语言，否则使用浏览器语言中第一个应用支持的语言
 *
 * @param supported Languages the app has texts for 应用支持的语言
 * @param preferred Languages in the order the visitor prefers them 按访问者偏好排序的语言
 * @param fallback Used when nothing matches 没有匹配时使用的语言
 */
export function resolveLocale(supported: readonly string[], preferred: readonly (string | undefined)[], fallback: string): string {
  for (const locale of preferred) {
    // `zh-Hans-CN` is served by `zh` when there is nothing more specific
    // 没有更具体的语言时，`zh-Hans-CN` 使用 `zh`
    const match = locale && (supported.find(item => item === locale) ?? supported.find(item => item === locale.split("-")[0]));
    if (match) {
      return match;
    }
  }
  return fallback;
}

/**
 * The name of a language in that language, for example `中文`
 * 语言以自身文字书写的名称，例如 `中文`
 */
export function getLanguageName(locale: string): string {
  return new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;
}
