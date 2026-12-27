import type { ThemeTokens } from "@celeris/theme";
import type { ConfigProviderProps } from "naive-ui";
import type { ComputedRef, MaybeRefOrGetter } from "vue";
import { darkTheme, dateZhCN, zhCN } from "naive-ui";
import { computed, toValue } from "vue";
import { createNaiveTheme } from "./createNaiveTheme";
import { naiveComponentOptions, naiveIcons } from "./naiveIcons";

export interface NaiveConfigOptions {
  tokens: ThemeTokens;
  isDark: boolean;
  /**
   * The current language, Naive UI has texts of its own
   * 当前语言，Naive UI 自带部分文字
   */
  locale: string;
}

/**
 * The configuration of Naive UI, for `<NConfigProvider>` and for `createDiscreteApi`
 * Naive UI 的配置，用于 `<NConfigProvider>` 和 `createDiscreteApi`
 */
export function useNaiveConfig({ tokens, isDark, locale }: { [K in keyof NaiveConfigOptions]: MaybeRefOrGetter<NaiveConfigOptions[K]> }): ComputedRef<ConfigProviderProps> {
  return computed(() => {
    const isChinese = toValue(locale).startsWith("zh");
    return {
      clsPrefix: "ca",
      namespace: "ca",
      inlineThemeDisabled: true,
      icons: naiveIcons,
      componentOptions: naiveComponentOptions,
      theme: toValue(isDark) ? darkTheme : null,
      themeOverrides: createNaiveTheme(toValue(tokens)),
      locale: isChinese ? zhCN : null,
      dateLocale: isChinese ? dateZhCN : null,
    };
  });
}
