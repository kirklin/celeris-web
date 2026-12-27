import { describe, expect, it } from "vitest";
import { filterMenuItems } from "../filterMenuItems";
import { findTrigger } from "../findTrigger";

describe("findTrigger", () => {
  it("lists the skills after a slash at the start of a word", () => {
    expect(findTrigger("/")).toEqual({ type: "skills", start: 0, query: "" });
    expect(findTrigger("Please /wri")).toEqual({ type: "skills", start: 7, query: "wri" });
  });

  it("leaves paths and dates alone", () => {
    expect(findTrigger("2026/12")).toBeUndefined();
    expect(findTrigger("/src/app")).toBeUndefined();
  });

  it("lists the files after an @, also in the middle of a sentence without spaces", () => {
    expect(findTrigger("请阅读@会议")).toEqual({ type: "library", start: 3, query: "会议" });
  });

  it("is over with the next space", () => {
    expect(findTrigger("/plan ")).toBeUndefined();
    expect(findTrigger("@notes and")).toBeUndefined();
    expect(findTrigger("")).toBeUndefined();
  });
});

describe("filterMenuItems", () => {
  const items = [
    { group: "Skills", label: "Plan", hint: "Set dates" },
    { group: "Skills", label: "Data analysis", hint: "What changed" },
    { group: "Library", label: "Update.pdf" },
  ];
  const search = (query: string) => filterMenuItems(items, query).map(({ label }) => label);

  it("prefers the name to the description, and keeps the groups together", () => {
    expect(search("da")).toEqual(["Data analysis", "Plan", "Update.pdf"]);
  });

  it("ignores case and spaces around the query", () => {
    expect(search(" PLAN ")).toEqual(["Plan"]);
    expect(search("nothing")).toEqual([]);
  });

  it("keeps everything without a query", () => {
    expect(filterMenuItems(items, "")).toEqual(items);
  });
});
