import type { TabStyle } from "../tabs";

/**
 * What a page tells about itself. A router keeps it as the metadata of a route.
 * 页面的描述信息，路由库将其保存为路由的元信息。
 */
export interface PageMeta {
  /**
   * Title of the page.
   * 页面标题
   */
  title: string;

  /**
   * The icon to show in the menu.
   * 菜单中显示的图标
   */
  icon?: string;

  /**
   * The icon to show while the page is open, a filled version of `icon` for example.
   * 页面打开时显示的图标，例如 `icon` 的实心版本
   */
  activeIcon?: string;

  /**
   * Order number for sorting the menu, smaller numbers come first.
   * 菜单的排序号，数字小的排在前面
   */
  orderNumber?: number;

  /**
   * The roles that can access the page, everyone when it is missing.
   * 可以访问页面的角色，不填时所有人都可以访问
   */
  allowedRoles?: string[];

  /**
   * Whether to ignore authentication for the page.
   * 是否忽略页面的身份验证
   */
  shouldIgnoreAuth?: boolean;

  /**
   * Whether to keep the page alive after leaving.
   * 离开页面后是否保持页面存活
   */
  shouldKeepAlive?: boolean;

  /**
   * The URL of the page to show in an iframe.
   * 在 iframe 中显示页面的 URL
   */
  iframeLink?: string;

  /**
   * The URL of the page to open in a new browser tab.
   * 在浏览器新标签页中打开的 URL
   */
  externalLink?: string;

  /**
   * The name of the transition to use when navigating to this page.
   * 导航到该页面时使用的过渡动画名称
   */
  transitionName?: string;

  /**
   * The path of the menu item to highlight, for pages that are not in the menu themselves.
   * 需要高亮的菜单路径，用于自身不在菜单中的页面
   */
  currentActiveMenu?: string;

  /**
   * Whether to hide the page in the menu.
   * 是否在菜单中隐藏页面
   */
  shouldHideInMenu?: boolean;

  /**
   * Whether to hide the submenu of the page in the menu.
   * 是否在菜单中隐藏页面的子菜单
   */
  shouldHideSubMenuInMenu?: boolean;

  /**
   * Whether to show the first child in place of the page itself.
   * 是否在菜单中以第一个子页面代替页面本身
   */
  shouldShallowMenu?: boolean;

  /**
   * Whether to leave the path of the page out of the paths of its children.
   * 子页面的路径中是否省略该页面的路径
   */
  shouldHidePathForChildrenRouter?: boolean;

  /**
   * Whether the page is only a menu item, without a route of its own.
   * 是否仅作为菜单项存在，不注册路由
   */
  shouldIgnoreRoute?: boolean;

  /**
   * Whether to hide the page in the breadcrumb.
   * 是否在面包屑中隐藏页面
   */
  shouldHideBreadcrumb?: boolean;

  /**
   * Whether to hide the page in the tabs.
   * 是否在标签页中隐藏页面
   */
  shouldHideInTabs?: boolean;

  /**
   * How the tabs look while the page is open, the setting of the app when it is missing.
   * 页面打开时标签页的样式，不填时使用应用的全局设置
   */
  tabStyle?: TabStyle;
}

/**
 * The part of a route the rules in this package need. Every router has these fields.
 * 本包中的规则所需要的路由字段，各个路由库都具备。
 */
export interface PageNode {
  path: string;
  name?: string | symbol | null;
  redirect?: unknown;
  meta?: PageMeta;
  children?: PageNode[];
}

/**
 * An item of the menu
 * 菜单项
 */
export interface MenuItem {
  /**
   * The complete path of the page, or the address of another site
   * 页面的完整路径，或其他网站的地址
   */
  path: string;

  /**
   * Title of the menu item, usually the key of a translation
   * 菜单项标题，通常是翻译的键
   */
  title: string;

  /**
   * Icon of the menu item
   * 菜单项图标
   */
  icon?: string;

  /**
   * The icon to show while the page is open, a filled version of `icon` for example.
   * 页面打开时显示的图标，例如 `icon` 的实心版本
   */
  activeIcon?: string;

  /**
   * Order of the menu item, smaller numbers come first
   * 菜单项的排序号，数字小的排在前面
   */
  orderNumber?: number;

  /**
   * Child menu items
   * 子菜单项
   */
  children?: MenuItem[];
}
