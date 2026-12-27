import type { RouteLocationNormalized } from "vue-router";
import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useTabsStore } from "~/store/modules/tabs";

vi.hoisted(() => {
  vi.stubGlobal("localStorage", {});
  vi.stubGlobal("sessionStorage", {});
});

function route(fullPath: string, meta: Record<string, unknown> = {}) {
  const path = fullPath.split("?")[0];
  return { name: path, path, fullPath, meta: { title: path, ...meta } } as unknown as RouteLocationNormalized;
}

beforeEach(() => setActivePinia(createPinia()));

describe("tabs", () => {
  it("puts the page opened last first and keeps one tab per address", () => {
    const tabs = useTabsStore();
    ["/a", "/b", "/a?id=1", "/a"].forEach(path => tabs.addTab(route(path)));
    expect(tabs.tabs.map(tab => tab.fullPath)).toEqual(["/a", "/a?id=1", "/b"]);
  });

  it("skips the login page and hidden pages", () => {
    const tabs = useTabsStore();
    tabs.addTab(route("/login"));
    tabs.addTab(route("/a", { shouldHideInTabs: true }));
    expect(tabs.tabs).toEqual([]);
  });

  it("closes only the given tab", () => {
    const tabs = useTabsStore();
    ["/a?id=1", "/a?id=2"].forEach(path => tabs.addTab(route(path)));
    tabs.closeTab(tabs.tabs[0]);
    expect(tabs.tabs.map(tab => tab.fullPath)).toEqual(["/a?id=1"]);
  });

  it("shows a pinned tab once and returns it to the recent ones when unpinned", () => {
    const tabs = useTabsStore();
    tabs.addTab(route("/a"));
    const [tab] = tabs.tabs;
    tabs.pinnedTab(tab);
    tabs.pinnedTab(tab);
    expect(tabs.pinnedTabs).toHaveLength(1);
    expect(tabs.getLimitTabsList).toEqual([]);
    tabs.unpinTab(tab);
    expect(tabs.pinnedTabs).toEqual([]);
    expect(tabs.getLimitTabsList).toEqual([tab]);
  });
});
