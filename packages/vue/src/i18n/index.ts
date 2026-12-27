import type { I18n } from "vue-i18n";
import { getSavedLocale, resolveLocale, saveLocale } from "@celeris/core/i18n";
import { watch } from "vue";
import { createI18n } from "vue-i18n";

/**
 * Texts by key. Groups can be nested.
 * 按键名存放的文字，可以嵌套分组
 */
export interface MessageTree {
  [key: string]: string | MessageTree;
}

type Messages = Record<string, MessageTree>;

interface AppI18nOptions {
  /**
   * The texts of every language
   * 所有语言的文字
   */
  messages: Messages;
  /**
   * Used for missing texts, and when the browser prefers none of the languages
   * 缺少文字时使用；浏览器偏好的语言都不支持时也使用该语言
   */
  fallbackLocale?: string;
}

export type AppI18n = I18n<Messages, any, any, string, false>;

/**
 * Create the i18n instance of an app. It starts with the saved language, or the one of the browser, and saves every change.
 * 创建应用的多语言实例。初始语言为上次保存的语言或浏览器语言，之后的每次切换都会保存。
 */
export function createAppI18n({ messages, fallbackLocale = "en" }: AppI18nOptions): AppI18n {
  const i18n = createI18n({
    legacy: false,
    locale: resolveLocale(Object.keys(messages), [getSavedLocale(), ...navigator.languages], fallbackLocale),
    fallbackLocale,
    messages,
    missingWarn: false,
    fallbackWarn: false,
  }) as unknown as AppI18n;

  const { locale } = i18n.global;
  document.documentElement.lang = locale.value;
  watch(locale, (value) => {
    document.documentElement.lang = value;
    saveLocale(value);
  });
  return i18n;
}
