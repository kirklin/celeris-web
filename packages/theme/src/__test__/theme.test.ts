import { readFileSync } from "node:fs";
import { colord, extend } from "colord";
import a11yPlugin from "colord/plugins/a11y";
import { describe, expect, it } from "vitest";
import { createThemeTokens, FRAME_TONES, getContrastingColor, presetPrimaryColors, toCssVariables } from "../index";

extend([a11yPlugin]);

const modes = [["light", false], ["dark", true]] as const;
const tones = Object.keys(FRAME_TONES) as (keyof typeof FRAME_TONES)[];

function contrast(text: string, ...layers: string[]): number {
  // Lay half transparent colours over each other first, the way the browser does
  // 先像浏览器一样将半透明颜色逐层叠加
  const background = layers.reduce((below, layer) => {
    const [a, b] = [colord(below).toRgb(), colord(layer).toRgb()];
    const mix = (x: number, y: number) => x * (1 - b.a) + y * b.a;
    return colord({ r: mix(a.r, b.r), g: mix(a.g, b.g), b: mix(a.b, b.b) }).toHex();
  });
  return colord(text).contrast(background);
}

describe("theme.css", () => {
  it.each(modes)("has the default colours of the %s mode", (mode, isDark) => {
    const css = readFileSync(new URL("../../theme.css", import.meta.url), "utf8");
    const block = css.match(new RegExp(`/\\* tokens:${mode} \\*/([^]*?)/\\* tokens:end \\*/`))?.[1] ?? "";
    const variables = Object.fromEntries([...block.matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]));
    expect(variables).toEqual(toCssVariables(createThemeTokens({ isDark })));
  });
});

describe("createThemeTokens", () => {
  it.each(modes)("keeps text readable in the %s mode", (_mode, isDark) => {
    for (const frameTone of tones) {
      const tokens = createThemeTokens({ isDark, frameTone });
      for (const background of [tokens.frame, tokens.canvas, tokens.panel, tokens.sunken, tokens.popover]) {
        expect(contrast(tokens.foreground, background)).toBeGreaterThan(7);
        expect(contrast(tokens.mutedForeground, background)).toBeGreaterThan(4.5);
        // The selected item: link colour on the soft background
        // 选中项：浅色背景上的链接颜色
        expect(contrast(tokens.link, background, tokens.primarySoft)).toBeGreaterThan(4);
      }
    }
  });

  it("gets lighter from the frame to the page to the blocks on it", () => {
    for (const frameTone of tones) {
      for (const [, isDark] of modes) {
        const { frame, canvas, panel } = createThemeTokens({ isDark, frameTone });
        // `luminance()` is rounded to two digits, which is not enough for two dark colours
        // `luminance()` 只保留两位小数，不足以区分两个深色
        const [frameSum, canvasSum, panelSum] = [frame, canvas, panel].map((color) => {
          const { r, g, b } = colord(color).toRgb();
          return r + g + b;
        });
        expect(frameSum).toBeLessThan(canvasSum);
        expect(canvasSum).toBeLessThan(panelSum - 10);
      }
    }
  });

  it("keeps the text on buttons readable for every theme colour", () => {
    for (const themeColor of Object.values(presetPrimaryColors)) {
      for (const [, isDark] of modes) {
        const { primary, primaryForeground } = createThemeTokens({ themeColor, isDark });
        expect(contrast(primaryForeground, primary)).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("uses dark text on bright colours", () => {
    expect(getContrastingColor("#f7ba1e")).toBe("#1f2329");
    expect(getContrastingColor("#165dff")).toBe("#ffffff");
  });
});
