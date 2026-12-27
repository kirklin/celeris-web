import type { App } from "vue";
import { applyThemeTokens } from "@celeris/theme";
import { provideThemeTokens } from "@celeris/vue";
import { useThemeStore } from "~/stores/theme";

/**
 * Keep the page in step with the theme. Everything on <html> is derived from the store, so the two can never disagree.
 * 让页面与主题保持一致。<html> 上的状态全部由 store 推导，两者不会不一致。
 */
export function setupTheme(app: App): void {
  const themeStore = useThemeStore();
  const root = document.documentElement;
  const { tokens } = storeToRefs(themeStore);

  provideThemeTokens(app, tokens);

  watchEffect(() => {
    root.classList.toggle("dark", themeStore.isDark);
    applyThemeTokens(tokens.value);
  });

  watchEffect(() => {
    const { shouldEnableGrayMode, shouldEnableColorWeak } = themeStore.themeSetting;
    root.style.filter = [shouldEnableGrayMode && "grayscale(1)", shouldEnableColorWeak && "invert(0.8)"].filter(Boolean).join(" ");
  });
}
