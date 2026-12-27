import { flattenMenu } from "@celeris/core/menu";
import { useAccessStore } from "~/stores/access";
import { useSettingStore } from "~/stores/setting";
import { useThemeStore } from "~/stores/theme";

export interface SearchItem {
  key: string;
  icon?: string;
  title: string;
  onSelect: () => void;
}

export interface SearchGroup {
  title: string;
  items: SearchItem[];
}

/**
 * Everything the search can find: the pages of the user, and what can be done from anywhere
 * 可以搜索到的所有内容：用户可以访问的页面，以及可在任意位置执行的操作
 */
export function useSearchGroups(keywords: Ref<string[]>) {
  const { t } = useI18n();
  const router = useRouter();
  const accessStore = useAccessStore();
  const themeStore = useThemeStore();
  const { projectSetting } = useSettingStore();
  const { toggle: toggleFullScreen } = useFullscreen();

  // Only the pages themselves can be opened, their groups are shown as a prefix
  // 只列出可以打开的页面，所在分组作为前缀显示
  const pages = computed<SearchItem[]>(() => flattenMenu(accessStore.menus).map(({ path, title, icon, parentTitles }) => ({
    key: path,
    icon: icon ?? "icon-[tabler--file]",
    title: [...parentTitles, title].map(text => t(text)).join(" / "),
    onSelect: () => router.push(path),
  })));

  const actions = computed<SearchItem[]>(() => [
    {
      key: "toggle-dark",
      icon: themeStore.isDark ? "icon-[tabler--sun]" : "icon-[tabler--moon]",
      title: t(themeStore.isDark ? "search.useLight" : "search.useDark"),
      onSelect: () => {
        const shouldEnableDarkMode = !themeStore.isDark;
        Object.assign(themeStore.themeSetting, { shouldFollowSystemTheme: false, shouldEnableDarkMode });
      },
    },
    {
      key: "toggle-menu",
      icon: "icon-[tabler--layout-sidebar]",
      title: t("layout.toggleMenu"),
      onSelect: () => {
        projectSetting.isMenuCollapsed = !projectSetting.isMenuCollapsed;
      },
    },
    {
      key: "toggle-full-screen",
      icon: "icon-[tabler--maximize]",
      title: t("layout.toggleFullScreen"),
      onSelect: () => toggleFullScreen(),
    },
  ]);

  const groups = computed<SearchGroup[]>(() => [
    { title: t("search.pages"), items: pages.value.filter(matchKeywords) },
    { title: t("search.actions"), items: actions.value.filter(matchKeywords) },
  ].filter(({ items }) => items.length > 0));

  // Every word has to be found, in any order
  // 需要包含所有关键词，顺序不限
  function matchKeywords({ title }: SearchItem): boolean {
    const text = title.toLowerCase();
    return keywords.value.every(keyword => text.includes(keyword.toLowerCase()));
  }

  return { groups };
}
