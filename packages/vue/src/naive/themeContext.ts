import type { ThemeTokens } from "@celeris/theme";
import type { App, InjectionKey, Ref } from "vue";
import { createThemeTokens } from "@celeris/theme";
import { inject, ref } from "vue";

const THEME_TOKENS_KEY: InjectionKey<Readonly<Ref<ThemeTokens>>> = Symbol("celeris theme tokens");

/**
 * Share the colours with the components that draw by themselves, charts for example
 * 将颜色共享给自行绘制内容的组件，例如图表
 */
export function provideThemeTokens(app: App, tokens: Readonly<Ref<ThemeTokens>>): void {
  app.provide(THEME_TOKENS_KEY, tokens);
}

/**
 * The colours in use, the default ones when the app provides none
 * 当前使用的颜色；应用没有提供时使用默认颜色
 */
export function useThemeTokens(): Readonly<Ref<ThemeTokens>> {
  return inject(THEME_TOKENS_KEY, () => ref(createThemeTokens()), true);
}
