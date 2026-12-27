import type { PermissionMode } from "@celeris/core/permission";
import type { TabStyle } from "@celeris/core/tabs";
import type { FrameTone } from "@celeris/theme";
import type { RouterTransition } from "~/shared/constants";
import { PermissionModeConstants } from "@celeris/core/permission";
import { TabStyleConstants } from "@celeris/core/tabs";
import { presetPrimaryColors } from "@celeris/theme";
import { RouterTransitionConstants } from "~/shared/constants";

export interface ProjectSetting {
  permissionMode: PermissionMode;
  shouldShowFullContent: boolean;
  shouldShowLogo: boolean;
  shouldShowFooter: boolean;
  shouldShowSettingButton: boolean;
  shouldShowFullScreen: boolean;
  shouldShowSearch: boolean;
  shouldShowTabs: boolean;
  tabStyle: TabStyle;
  shouldShowBreadcrumb: boolean;
  shouldShowBreadcrumbIcon: boolean;
  shouldOpenKeepAlive: boolean;
  canEmbedIFramePage: boolean;
  isMenuCollapsed: boolean;
  transitionSetting: {
    shouldEnable: boolean;
    routerBasicTransition: RouterTransition;
    shouldOpenPageLoading: boolean;
    shouldOpenProgress: boolean;
  };
}

export const DEFAULT_PROJECT_SETTING: ProjectSetting = {
  // 权限模式
  // The permission mode
  permissionMode: PermissionModeConstants.ROUTE_MAPPING,

  // 主界面全屏显示，不显示菜单和顶部
  // Whether to display the main interface in full screen, without menu and top bar
  shouldShowFullContent: false,

  // 是否显示 logo
  // Whether to display the logo
  shouldShowLogo: true,

  // 是否显示全局底部
  // Whether to display the global footer
  shouldShowFooter: false,

  // 是否显示配置按钮
  // Whether to display the setting button
  shouldShowSettingButton: true,

  // 是否显示全屏按钮
  // Whether to display the full screen button
  shouldShowFullScreen: true,

  // 是否显示搜索
  // Whether to display the search
  shouldShowSearch: true,

  // 是否显示标签页
  // Whether to display the tabs
  shouldShowTabs: true,

  // 标签页的样式，页面可以通过 `meta.tabStyle` 单独设置
  // How the tabs look, a page can have a style of its own with `meta.tabStyle`
  tabStyle: TabStyleConstants.CONNECTED,

  // 是否显示面包屑
  // Whether to display the breadcrumb
  shouldShowBreadcrumb: true,

  // 是否显示面包屑图标
  // Whether to display the breadcrumb icon
  shouldShowBreadcrumbIcon: true,

  // 是否启用 keep-alive，只对设置了 `shouldKeepAlive` 的页面生效
  // Whether to enable keep-alive, for the pages that set `shouldKeepAlive`
  shouldOpenKeepAlive: true,

  // 是否可以嵌入 iframe 页面
  // Whether to embed iframe pages
  canEmbedIFramePage: true,

  // 是否收起菜单
  // Whether the menu is collapsed
  isMenuCollapsed: false,

  // 动画配置
  // The animation configuration
  transitionSetting: {
    // 是否开启页面切换动画
    // Whether to open the page switching animation
    shouldEnable: true,
    // 路由基本切换动画
    // Route basic switching animation
    routerBasicTransition: RouterTransitionConstants.FADE,
    // 是否开启页面切换加载
    // Whether to open page switching loading
    shouldOpenPageLoading: true,
    // 是否开启顶部进度条
    // Whether to open the top progress bar
    shouldOpenProgress: true,
  },
};

export interface ThemeSetting {
  shouldFollowSystemTheme: boolean;
  shouldEnableDarkMode: boolean;
  shouldEnableGrayMode: boolean;
  shouldEnableColorWeak: boolean;
  themeColor: string;
  frameTone: FrameTone;
}

export const DEFAULT_THEME_SETTING: ThemeSetting = {
  // 是否开启跟随系统颜色
  // Whether to follow the system theme
  shouldFollowSystemTheme: true,

  // 是否开启黑暗模式
  // Whether to enable the dark mode
  shouldEnableDarkMode: false,

  // 网站灰色模式，开启可能是因为某些悲伤的日子
  // Whether to enable the gray mode of the website, which may be enabled due to some sad days
  shouldEnableGrayMode: false,

  // 是否开启色弱模式
  // Whether to enable the color weak mode
  shouldEnableColorWeak: false,

  // 主题颜色
  // The theme color
  themeColor: presetPrimaryColors.celerisBlue,

  // 内容面板四周底框的颜色
  // The colour of the frame around the content panel
  frameTone: "air",
};
