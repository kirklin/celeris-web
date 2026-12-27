import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const folder = new URL("../../icons/", import.meta.url);
const icons = readdirSync(folder).map(file => [file, readFileSync(new URL(file, folder), "utf8")] as const);

describe("icon set", () => {
  // One grid and one line width is what makes the icons look like a family
  // 使用同一网格和同一线条粗细，图标才会像一套
  it.each(icons)("draws %s on the shared grid", (file, svg) => {
    expect(file).toMatch(/^[a-z]+(-[a-z]+)*\.svg$/);
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1\.6" stroke-linecap="round" stroke-linejoin="round">/);
  });

  // Colours come from the text around an icon. Black and white only cut shapes out in a mask
  // 颜色由周围的文字决定，黑白两色只用于在蒙版中镂空
  it.each(icons)("gives %s no colour of its own", (_, svg) => {
    const visible = svg.replace(/<mask[\s\S]*?<\/mask>/g, "");
    expect(visible.match(/(?:fill|stroke)="(?!none|currentColor)[^"]*"/g)).toBeNull();
  });
});
