import type { Tab } from "../index";
import { describe, expect, it } from "vitest";
import { getNextTab, getRecentTabs, openTab, pinTab, removeTab } from "../index";

function tab(fullPath: string): Tab {
  return { name: fullPath, fullPath, title: fullPath };
}

function open(...paths: string[]): Tab[] {
  return paths.reduce<Tab[]>((tabs, path) => openTab(tabs, tab(path)), []);
}

const paths = (tabs: Tab[]) => tabs.map(({ fullPath }) => fullPath);

describe("tabs", () => {
  it("puts the page opened last first and keeps one tab per address", () => {
    expect(paths(open("/a", "/b", "/a?id=1", "/a"))).toEqual(["/a", "/a?id=1", "/b"]);
  });

  it("closes only the given tab", () => {
    expect(paths(removeTab(open("/a?id=1", "/a?id=2"), "/a?id=2"))).toEqual(["/a?id=1"]);
  });

  it("goes to the most recent tab when the current one is closed", () => {
    expect(getNextTab(open("/a", "/b", "/c"), [], "/c")?.fullPath).toBe("/b");
  });

  it("goes to a pinned tab when nothing else is open", () => {
    expect(getNextTab(open("/a"), [tab("/a"), tab("/b")], "/a")?.fullPath).toBe("/b");
    expect(getNextTab(open("/a"), [], "/a")).toBeUndefined();
  });

  it("pins a tab once and keeps it out of the recent ones", () => {
    const pinned = pinTab(pinTab([], tab("/a")), tab("/a"));
    expect(paths(pinned)).toEqual(["/a"]);
    expect(paths(getRecentTabs(open("/a", "/b"), pinned, 3))).toEqual(["/b"]);
  });

  it("shows as many recent tabs as fit", () => {
    expect(paths(getRecentTabs(open("/a", "/b", "/c", "/d"), [], 3))).toEqual(["/b", "/c", "/d"]);
    expect(paths(getRecentTabs(open("/a", "/b", "/c", "/d", "/a"), [], 3))).toEqual(["/a", "/c", "/d"]);
  });

  it("keeps every tab in its place when an open one is used again", () => {
    expect(paths(getRecentTabs(open("/a", "/b", "/c", "/a"), [], 3))).toEqual(["/a", "/b", "/c"]);
  });
});
