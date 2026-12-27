/**
 * The frame is the area around the content panel: the sidebar and the header sit on it.
 * It is always darker than the panel, so that the panel stands out without a border or a shadow.
 * 底框是内容面板四周的区域，侧边栏和顶栏直接放在上面。
 * 它始终比面板更暗，因此面板不需要边框和阴影也能凸显出来。
 */
export const FRAME_TONES = {
  gray: { light: "#ebecee", dark: "#0a0a0a" },
  air: { light: "#e1e6f2", dark: "#101119" },
  blue: { light: "#d9e4f9", dark: "#0d1422" },
  slate: { light: "#dfe2e7", dark: "#111418" },
} as const;

export type FrameTone = keyof typeof FRAME_TONES;
