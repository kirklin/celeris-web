import type { Viewer } from "../utils/localize";
import { describe, expect, it } from "vitest";
import { CURRENT_USER_ID, CURRENT_USER_NAME, localize, text } from "../utils/localize";

const viewer: Viewer = { id: "2", fullName: "Ada", locale: "zh" };

describe("localize", () => {
  it("picks the language at every depth and leaves everything else alone", () => {
    const data = { name: text("群组", "Group"), tags: [text("公开", "Public"), "a"], count: 1, isPinned: false, owner: null };
    expect(localize(data, viewer)).toEqual({ name: "群组", tags: ["公开", "a"], count: 1, isPinned: false, owner: null });
    expect(localize(data, { ...viewer, locale: "en" })).toMatchObject({ name: "Group", tags: ["Public", "a"] });
  });

  it("fills in the current user", () => {
    expect(localize(text(`@${CURRENT_USER_NAME} 你好`, "Hi"), viewer)).toBe("@Ada 你好");
    expect(localize({ ownerId: CURRENT_USER_ID }, viewer)).toEqual({ ownerId: "2" });
  });

  it("lists the current user once", () => {
    expect(localize(["25", CURRENT_USER_ID, "2", "30"], viewer)).toEqual(["25", "2", "30"]);
  });
});
