import type { ConfigProviderProps } from "naive-ui";
import { renderIcon } from "../components/renderIcon";

/**
 * Icons Naive UI shows by itself, in messages and close buttons for example, taken from the icon set of the theme
 * Naive UI 自行显示的图标（例如消息提示和关闭按钮），统一使用主题的图标集
 */
export const naiveIcons: ConfigProviderProps["icons"] = {
  close: renderIcon("icon-[ca--close]"),
  clear: renderIcon("icon-[ca--error-filled]"),
  success: renderIcon("icon-[ca--success-filled]"),
  error: renderIcon("icon-[ca--error-filled]"),
  info: renderIcon("icon-[ca--info-filled]"),
  warning: renderIcon("icon-[ca--warning-filled]"),
};

export const naiveComponentOptions: ConfigProviderProps["componentOptions"] = {
  Empty: { renderIcon: renderIcon("icon-[ca--inbox]") },
};
