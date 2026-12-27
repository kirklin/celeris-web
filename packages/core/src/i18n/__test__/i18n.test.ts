import { describe, expect, it } from "vitest";
import { getFailureMessage, getLanguageName, resolveLocale } from "../index";

describe("resolveLocale", () => {
  it.each([
    [["zh", "en-US"], "zh"],
    [[undefined, "zh-Hans-CN", "en"], "zh"],
    [[undefined, "fr", "en-US"], "en"],
    [["fr"], "en"],
    [[], "en"],
  ])("picks from %j", (preferred, expected) => {
    expect(resolveLocale(["en", "zh"], preferred, "en")).toBe(expected);
  });
});

describe("texts", () => {
  it("names a language in that language", () => {
    expect(getLanguageName("zh")).toBe("中文");
    expect(getLanguageName("en")).toBe("English");
  });

  it("falls back to the general message", () => {
    expect(getFailureMessage(418, "en")).toBe("Something went wrong. Try again.");
    expect(getFailureMessage(404, "zh-CN")).toBe("请求的内容不存在");
  });
});
