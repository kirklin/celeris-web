import { generateColorPalettes } from "@kirklin/palette";

export { generateColorPalettes };

/**
 * The colours the settings offer as the theme colour
 * 设置中可以选择的主题颜色
 */
export const presetPrimaryColors = {
  celerisBlue: "#165dff",
  blue: "#3491fa",
  purple: "#722ed1",
  pinkpurple: "#d91ad9",
  magenta: "#f5319d",
  red: "#f53f3f",
  orangered: "#f77234",
  orange: "#ff7d00",
  gold: "#f7ba1e",
  lime: "#9fdb1d",
  green: "#00b42a",
  gray: "#86909c",
} as const;

export type PresetPrimaryColor = keyof typeof presetPrimaryColors;
