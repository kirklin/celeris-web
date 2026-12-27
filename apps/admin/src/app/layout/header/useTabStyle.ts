import type { TabStyle } from "@celeris/core/tabs";
import { useSettingStore } from "~/stores/setting";

/**
 * How the tabs look: the way the current page asks for, or else the one from the settings
 * 标签页的样式：优先使用当前页面自身的设置，否则使用全局设置
 */
export function useTabStyle(): ComputedRef<TabStyle> {
  const route = useRoute();
  const { projectSetting } = useSettingStore();
  return computed(() => route.meta.tabStyle ?? projectSetting.tabStyle);
}
