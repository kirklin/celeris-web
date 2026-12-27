/**
 * An open page. Pages with different parameters are different tabs.
 * 一个已打开的页面，参数不同的页面属于不同的标签页。
 */
export interface Tab {
  name: string;
  fullPath: string;
  title: string;
}

/**
 * Put a page in front, keeping one tab per address
 * 将页面放到最前面，每个地址只保留一个标签页
 */
export function openTab(tabs: readonly Tab[], tab: Tab): Tab[] {
  return [tab, ...removeTab(tabs, tab.fullPath)];
}

/**
 * Remove a tab from a list
 * 从列表中移除标签页
 */
export function removeTab(tabs: readonly Tab[], fullPath: string): Tab[] {
  return tabs.filter(tab => tab.fullPath !== fullPath);
}

/**
 * The tab to show once the current one is closed: the one used most recently, then a pinned one
 * 关闭当前标签页后要显示的标签页：优先最近使用的，其次是固定的
 */
export function getNextTab(tabs: readonly Tab[], pinnedTabs: readonly Tab[], closingPath: string): Tab | undefined {
  return [...tabs, ...pinnedTabs].find(tab => tab.fullPath !== closingPath);
}

/**
 * Keep a tab in view, also after the browser is closed
 * 固定标签页，关闭浏览器后仍会保留
 */
export function pinTab(pinnedTabs: readonly Tab[], tab: Tab): Tab[] {
  return pinnedTabs.some(({ fullPath }) => fullPath === tab.fullPath) ? [...pinnedTabs] : [tab, ...pinnedTabs];
}

/**
 * The tabs to show next to the pinned ones, the most recent one last
 * 固定标签页旁边要显示的标签页，最近使用的排在最后
 *
 * @param tabs Every open tab, the most recent one first 所有已打开的标签页，最近使用的排在最前
 * @param pinnedTabs Shown on their own, so they are left out here 单独显示，因此不包含在结果中
 * @param limit How many fit 最多显示的数量
 */
export function getRecentTabs(tabs: readonly Tab[], pinnedTabs: readonly Tab[], limit: number): Tab[] {
  return tabs
    .filter(tab => !pinnedTabs.some(({ fullPath }) => fullPath === tab.fullPath))
    .slice(0, limit)
    .reverse();
}
