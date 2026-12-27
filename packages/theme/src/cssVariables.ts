import type { ThemeTokens } from "./tokens";

/**
 * Name the colours the way CSS does: `primaryHover` becomes `--primary-hover`
 * 按 CSS 的习惯为颜色命名：`primaryHover` 对应 `--primary-hover`
 */
export function toCssVariables(tokens: ThemeTokens): Record<string, string> {
  return Object.fromEntries(
    Object.entries(tokens).map(([name, color]) => [`--${name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}`, color]),
  );
}

/**
 * Put the colours on the page. Styles read them through the variables, so nothing has to render again.
 * 将颜色写入页面。样式通过变量读取颜色，因此不需要重新渲染。
 */
export function applyThemeTokens(tokens: ThemeTokens, element: HTMLElement = document.documentElement): void {
  for (const [name, color] of Object.entries(toCssVariables(tokens))) {
    element.style.setProperty(name, color);
  }
}
