import type { FrameTone } from "./frame";
import { colord, extend } from "colord";
import a11yPlugin from "colord/plugins/a11y";
import mixPlugin from "colord/plugins/mix";
import { FRAME_TONES } from "./frame";
import { generateColorPalettes, presetPrimaryColors } from "./palette";

extend([a11yPlugin, mixPlugin]);

/**
 * Every colour the interface uses, named after what it is for
 * 界面使用的所有颜色，按用途命名
 */
export interface ThemeTokens {
  /**
   * Around the content panel, below the sidebar and the header
   * 内容面板四周，位于侧边栏和顶栏下方
   */
  frame: string;
  /**
   * The background of a page, below its blocks
   * 页面背景，位于各个区块下方
   */
  canvas: string;
  /**
   * The blocks of a page, and every other surface with content on it
   * 页面中的区块，以及其他承载内容的表面
   */
  panel: string;
  /**
   * Secondary areas inside a panel: a second column, the head of a table
   * 面板内的次要区域，例如第二列、表头
   */
  sunken: string;
  /**
   * Whatever floats above the page: dialogs, menus, tooltips
   * 浮在页面上方的内容，例如对话框、菜单、提示
   */
  popover: string;

  /**
   * Titles and body text
   * 标题和正文
   */
  foreground: string;
  /**
   * Descriptions and labels
   * 说明和标签
   */
  mutedForeground: string;
  /**
   * Placeholders and disabled text, too light for anything that has to be read
   * 占位符和禁用文字，颜色较浅，不能用于必须阅读的内容
   */
  subtleForeground: string;

  /**
   * Lines between areas
   * 区域之间的分隔线
   */
  border: string;
  /**
   * Outlines of controls
   * 控件的边框
   */
  input: string;
  /**
   * Below the pointer
   * 指针悬停时的背景
   */
  hover: string;

  /**
   * Filled buttons and everything that is switched on
   * 实心按钮和所有开启状态
   */
  primary: string;
  primaryHover: string;
  primaryPressed: string;
  /**
   * Text on `primary`
   * `primary` 上的文字
   */
  primaryForeground: string;
  /**
   * Background of the selected item
   * 选中项的背景
   */
  primarySoft: string;
  /**
   * Links and the text of the selected item
   * 链接和选中项的文字
   */
  link: string;

  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface ThemeOptions {
  isDark?: boolean;
  themeColor?: string;
  frameTone?: FrameTone;
}

const LIGHT_NEUTRALS = {
  canvas: "#f5f6f8",
  panel: "#ffffff",
  sunken: "#f5f6f7",
  popover: "#ffffff",
  foreground: "#1f2329",
  mutedForeground: "#575d66",
  subtleForeground: "#8f959e",
  border: "#e4e6e9",
  input: "#d0d3d6",
  hover: "rgba(31, 35, 41, 0.06)",
};

const DARK_NEUTRALS: typeof LIGHT_NEUTRALS = {
  canvas: "#18181a",
  panel: "#202021",
  sunken: "#2a2a2b",
  popover: "#2d2d2e",
  foreground: "#ebebeb",
  mutedForeground: "#a6a6a6",
  subtleForeground: "#757575",
  border: "#38383a",
  input: "#4e4e50",
  hover: "rgba(255, 255, 255, 0.08)",
};

/**
 * Work out every colour from the theme colour, the frame and the mode.
 * CSS variables, component libraries and charts all read the result, so they can never disagree.
 * 根据主题颜色、底框和深浅模式计算所有颜色。
 * CSS 变量、组件库和图表都读取同一份结果，因此不会不一致。
 */
export function createThemeTokens({ isDark = false, themeColor = presetPrimaryColors.celerisBlue, frameTone = "air" }: ThemeOptions = {}): ThemeTokens {
  // From light to dark, the sixth one is the colour itself
  // 由浅到深排列，第六个是颜色本身
  const palette = generateColorPalettes(themeColor);
  const primary = isDark ? colord(palette[5]).mix(palette[4], 0.5).toHex() : palette[5];

  return {
    frame: FRAME_TONES[frameTone][isDark ? "dark" : "light"],
    ...(isDark ? DARK_NEUTRALS : LIGHT_NEUTRALS),

    primary,
    primaryHover: isDark ? palette[3] : palette[4],
    primaryPressed: isDark ? palette[5] : palette[6],
    primaryForeground: getContrastingColor(primary),
    primarySoft: colord(primary).alpha(isDark ? 0.24 : 0.1).toRgbString(),
    // Text needs more contrast than a filled button does
    // 文字比实心按钮需要更高的对比度
    link: isDark ? palette[3] : colord(palette[5]).mix(palette[6], 0.5).toHex(),

    success: isDark ? "#27c346" : "#00a327",
    warning: isDark ? "#ff9626" : "#f07300",
    error: isDark ? "#f76560" : "#e63535",
    info: isDark ? "#7e8894" : "#6b7785",
  };
}

/**
 * White or black, whichever is easier to read on the colour. White wins as long as it is readable.
 * 返回在该颜色上更易读的白色或黑色。只要白色足够清晰，就优先使用白色。
 */
export function getContrastingColor(background: string): string {
  return colord(background).contrast("#ffffff") >= 3 ? "#ffffff" : "#1f2329";
}
