import { describe, expect, it } from "vitest";
import { formatFieldValue } from "../formatFieldValue";

describe("formatFieldValue", () => {
  const day = new Date(2026, 0, 5).getTime();
  const nextDay = new Date(2026, 0, 6).getTime();

  it("shows money, dates and text the way people write them", () => {
    expect(formatFieldValue("money", 9600, "zh")).toBe("¥9,600");
    expect(formatFieldValue("money", 12.5, "zh")).toBe("¥12.5");
    expect(formatFieldValue("date", day, "zh")).toBe("2026-01-05");
    expect(formatFieldValue("dateRange", [day, nextDay], "zh")).toBe("2026-01-05 - 2026-01-06");
    expect(formatFieldValue("text", " Berlin ", "en")).toBe("Berlin");
  });

  it("keeps zero, but nothing for an empty field", () => {
    expect(formatFieldValue("number", 0, "zh")).toBe("0");
    expect(formatFieldValue("number", null, "zh")).toBe("");
    expect(formatFieldValue("text", "", "zh")).toBe("");
  });
});
