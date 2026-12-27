import type { ThemeSetting } from "@celeris/types";
import type { GlobalTheme, GlobalThemeOverrides } from "naive-ui";
import { cloneDeep, deepMerge } from "@celeris/utils";
import { darkTheme, lightTheme } from "naive-ui";
import { defineStore } from "pinia";
import { DEFAULT_THEME_SETTING } from "~/setting/themeSetting";
import { APP_DESIGN_STORE_ID } from "../../constants";
import { getNaiveUICustomTheme } from "./themeUtils";

interface DesignState {
  themeSetting: ThemeSetting;
}
const isOsDarkTheme = usePreferredDark();
export const useDesignStore = defineStore(APP_DESIGN_STORE_ID, {
  persist: {
    pick: ["themeSetting"],
  },
  state: (): DesignState => ({
    themeSetting: cloneDeep(DEFAULT_THEME_SETTING),
  }),
  getters: {
    //  获取主题设置
    getThemeSetting(state): ThemeSetting {
      return state.themeSetting;
    },
    //   获取Naive UI 预设主题
    getNaiveUIPresetTheme(): GlobalTheme {
      return this.getDarkMode ? darkTheme : lightTheme;
    },
    // 获取Naive UI 自定义主题
    getNaiveUICustomTheme(state): GlobalThemeOverrides | null {
      return getNaiveUICustomTheme({
        ...state.themeSetting.otherColor,
        primary: state.themeSetting.themeColor,
      }, this.getDarkMode);
    },
    //  获取暗黑模式
    getDarkMode(state): boolean {
      if (this.getFollowSystemTheme) {
        return isOsDarkTheme.value;
      }
      return state.themeSetting.shouldEnableDarkMode;
    },
    //  获取色弱模式
    getColorWeakMode(state): boolean {
      return state.themeSetting.shouldEnableColorWeak;
    },
    //  获取灰色模式
    getGrayMode(state): boolean {
      return state.themeSetting.shouldEnableGrayMode;
    },
    //  获取跟随系统主题
    getFollowSystemTheme(state): boolean {
      return state.themeSetting.shouldFollowSystemTheme;
    },
    //  获取主题颜色
    getThemeColor(state): string {
      return state.themeSetting.themeColor;
    },
  },
  actions: {
    // 设置主题
    setThemeSetting(themeSetting: Partial<ThemeSetting>): void {
      this.themeSetting = deepMerge(this.themeSetting, themeSetting);
    },
    // 设置暗黑模式
    setDarkMode(darkMode: boolean): void {
      // Choosing a mode by hand means no longer following the system
      // 手动选择后不再跟随系统
      this.setThemeSetting({ shouldEnableDarkMode: darkMode, shouldFollowSystemTheme: false });
    },
    // 设置色弱模式
    setColorWeakMode(colorWeakMode: boolean): void {
      this.setThemeSetting({ shouldEnableColorWeak: colorWeakMode });
    },
    // 设置灰色模式
    setGrayMode(grayMode: boolean): void {
      this.setThemeSetting({ shouldEnableGrayMode: grayMode });
    },
    // 设置跟随系统主题
    setFollowSystemTheme(followSystemTheme: boolean): void {
      // Keep what is on screen when the switch is turned off
      // 关闭跟随系统时，保持当前显示的模式
      this.setThemeSetting({ shouldEnableDarkMode: this.getDarkMode, shouldFollowSystemTheme: followSystemTheme });
    },
    // 设置主题颜色
    setThemeColor(themeColor: string): void {
      this.setThemeSetting({ themeColor });
    },
    // 重置状态
    resetDesignState() {
      this.themeSetting = cloneDeep(DEFAULT_THEME_SETTING);
    },
  },
});

// Need to be used outside the setup
export function useDesignStoreWithOut() {
  return useDesignStore(store);
}
