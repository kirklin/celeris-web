import { describe, expect, it } from "vitest";
import { formatFileSize } from "../formatFileSize";

describe("formatFileSize", () => {
  it("uses the largest unit that fits", () => {
    expect([0, 900, 1024, 48 * 1024, 1.3 * 1024 ** 2, 3 * 1024 ** 4].map(formatFileSize)).toEqual(["0 B", "900 B", "1 KB", "48 KB", "1.3 MB", "3072 GB"]);
  });
});
