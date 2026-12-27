import { createThemeTokens, presetPrimaryColors } from "@celeris/theme";
import { describe, expect, it } from "vitest";
import { createNaiveTheme } from "../naive/createNaiveTheme";

describe("createNaiveTheme", () => {
  it("takes the colours of the theme", () => {
    const tokens = createThemeTokens({ themeColor: presetPrimaryColors.purple });
    const { common, Menu } = createNaiveTheme(tokens);
    expect(common?.primaryColor).toBe(tokens.primary);
    expect(common?.bodyColor).toBe(tokens.panel);
    expect(Menu?.itemTextColorActive).toBe(tokens.link);
  });

  it("writes readable text on buttons in dark mode", () => {
    const { Button } = createNaiveTheme(createThemeTokens({ isDark: true })) as { Button: Record<string, string> };
    expect(Button.textColorPrimary).toBe("#ffffff");
    expect(Button.textColorHoverPrimary).toBe("#ffffff");
  });

  it("writes dark text on bright buttons", () => {
    const { Button } = createNaiveTheme(createThemeTokens({ themeColor: presetPrimaryColors.gold })) as { Button: Record<string, string> };
    expect(Button.textColorPrimary).toBe("#1f2329");
  });
});
