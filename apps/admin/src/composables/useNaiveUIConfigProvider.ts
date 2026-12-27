import type { ConfigProviderProps } from "naive-ui";
import type { ComputedRef } from "vue";
import { dateZhCN, zhCN } from "naive-ui";
import { useAppSetting, useThemeSetting } from "~/composables/setting";
import { designNamespace, designPrefixCls } from "~/setting/designSetting";

// Naive UI Config Provider
export function useNaiveUIConfigProvider(): { configProviderProps: ComputedRef<ConfigProviderProps> } {
  const { getNaiveUIPresetTheme, getNaiveUICustomTheme } = useThemeSetting();
  const { getLocale } = useAppSetting();

  const configProviderProps = computed<ConfigProviderProps>(() => ({
    clsPrefix: designPrefixCls,
    theme: getNaiveUIPresetTheme.value,
    themeOverrides: getNaiveUICustomTheme.value,
    namespace: designNamespace,
    locale: getLocale.value === "zh" ? zhCN : null,
    dateLocale: getLocale.value === "zh" ? dateZhCN : null,
    inlineThemeDisabled: true,
  }));

  return {
    configProviderProps,
  };
}
