import { breakpointsTailwind, createSharedComposable, useBreakpoints } from "@vueuse/core";

/**
 * The size of the screen, with the breakpoints of Tailwind
 * 屏幕尺寸，断点与 Tailwind 一致
 */
export const useScreen = createSharedComposable(() => {
  const breakpoints = useBreakpoints(breakpointsTailwind);

  return {
    // Below `md` the sidebar becomes a drawer
    // 小于 `md` 时，侧边栏变为抽屉
    isMobile: breakpoints.smaller("md"),
    // 1024 pixels and more: there is room for a second column
    // 大于等于 1024 像素：可以容纳第二列
    isDesktop: breakpoints.greaterOrEqual("lg"),
    // 1536 pixels and more
    // 大于等于 1536 像素
    isWide: breakpoints.greaterOrEqual("2xl"),
  };
});
