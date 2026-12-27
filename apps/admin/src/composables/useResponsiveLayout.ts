import { breakpoints } from "@celeris/hooks";

// Below the `md` breakpoint the sidebar becomes a drawer
// 小于 `md` 断点时，侧边栏变为抽屉
const isMobile = breakpoints.smaller("md");
const isMobileMenuOpen = ref(false);

export function useResponsiveLayout() {
  return {
    isMobile,
    isMobileMenuOpen,
  };
}
