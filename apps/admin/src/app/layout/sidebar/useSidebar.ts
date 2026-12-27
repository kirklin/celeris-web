import { useSettingStore } from "~/stores/setting";

/**
 * The menu is a column on large screens and a drawer on small ones
 * 菜单在大屏幕上是一列，在小屏幕上是抽屉
 */
export const useSidebar = createGlobalState(() => {
  const { projectSetting } = useSettingStore();
  const { isMobile } = useScreen();
  const isMobileMenuOpen = ref(false);

  function toggleMenu() {
    if (isMobile.value) {
      isMobileMenuOpen.value = !isMobileMenuOpen.value;
    } else {
      projectSetting.isMenuCollapsed = !projectSetting.isMenuCollapsed;
    }
  }

  return { isMobileMenuOpen, toggleMenu };
});
