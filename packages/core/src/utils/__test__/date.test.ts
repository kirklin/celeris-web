import { describe, expect, it } from "vitest";
import { formatToDate, formatToDateTime, getDaysAgo } from "../date";

describe("formatToDate function", () => {
  it("should return formatted date when given a valid date object", () => {
    const validDate = new Date("2023-01-01T00:00:00.000");
    const expectedOutput = "2023-01-01";
    const actualOutput = formatToDate(validDate);
    expect(actualOutput).toBe(expectedOutput);
  });

  it("should return formatted date with the given format when passed a valid date object and a format string", () => {
    const validDate = new Date("2023-01-01T00:00:00.000");
    const formatString = "YYYY-MM-DD";
    const expectedOutput = "2023-01-01";
    const actualOutput = formatToDate(validDate, formatString);
    expect(actualOutput).toBe(expectedOutput);
  });

  it("should throw an error when passed an invalid date string", () => {
    const invalidDate = "2018-10-10-10-10-10";
    const expectedOutput = "Invalid Date";
    const actualOutput = formatToDate(invalidDate);
    expect(actualOutput).toBe(expectedOutput);
  });
});

describe("formatToDateTime function", () => {
  it("should return formatted date and time when given a valid date object", () => {
    const validDate = new Date("2023-01-01T00:00:00.000");
    const expectedOutput = "2023-01-01 00:00:00"; // assuming timezone offset is +08:00
    const actualOutput = formatToDateTime(validDate);
    expect(actualOutput).toBe(expectedOutput);
  });

  it("should throw an error when passed an invalid date string", () => {
    const invalidDate = "2018-10-10-10-10-10";
    const expectedOutput = "Invalid Date";
    const actualOutput = formatToDateTime(invalidDate);
    expect(actualOutput).toBe(expectedOutput);
  });
});

describe("getDaysAgo", () => {
  it("counts by the calendar, not by 24 hours", () => {
    const justAfterMidnight = new Date(2026, 5, 2, 0, 1).getTime();
    expect(getDaysAgo(new Date(2026, 5, 2, 0, 0).getTime(), justAfterMidnight)).toBe(0);
    expect(getDaysAgo(new Date(2026, 5, 1, 23, 59).getTime(), justAfterMidnight)).toBe(1);
    expect(getDaysAgo(new Date(2026, 4, 31, 12).getTime(), justAfterMidnight)).toBe(2);
  });
});
