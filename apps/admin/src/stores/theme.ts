import type { ThemeSetting } from "./defaultSetting";
import { createThemeTokens } from "@celeris/theme";
import { defineStore } from "pinia";
import { DEFAULT_THEME_SETTING } from "./defaultSetting";

/**
 * The colours of the app. Everything that shows a colour reads it from `tokens`.
 * 应用的配色，所有颜色都从 `tokens` 读取。
 */
export const useThemeStore = defineStore("APP_THEME_STORE", () => {
  const themeSetting = ref<ThemeSetting>({ ...DEFAULT_THEME_SETTING });
  const isSystemDark = usePreferredDark();

  // 当前是否为黑暗模式
  // Whether the dark mode is on right now
  const isDark = computed(() => themeSetting.value.shouldFollowSystemTheme ? isSystemDark.value : themeSetting.value.shouldEnableDarkMode);

  // 当前使用的所有颜色
  // Every colour in use
  const tokens = computed(() => createThemeTokens({
    isDark: isDark.value,
    themeColor: themeSetting.value.themeColor,
    frameTone: themeSetting.value.frameTone,
  }));

  // 重置主题
  // Reset the theme
  function resetThemeSetting() {
    themeSetting.value = { ...DEFAULT_THEME_SETTING };
  }

  return { themeSetting, isDark, tokens, resetThemeSetting };
}, {
  persist: { pick: ["themeSetting"] },
});
