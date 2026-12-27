import type { PageNode } from "../types";
import { describe, expect, it } from "vitest";
import { buildMenu, findMenuPath, flattenMenu, joinPath, matchPath } from "../index";

const pages: PageNode[] = [
  { path: "/users", meta: { title: "users", orderNumber: 2 }, children: [
    { path: "list", meta: { title: "list" } },
    { path: ":id", meta: { title: "detail", shouldHideInMenu: true } },
    { path: "groups", meta: { title: "groups" }, children: [{ path: "all", meta: { title: "all" } }] },
  ] },
  { path: "/dashboard", redirect: "/dashboard/index", meta: { title: "dashboard", orderNumber: 1, shouldHideSubMenuInMenu: true }, children: [
    { path: "index", meta: { title: "dashboard" } },
  ] },
  { path: "/secret", meta: { title: "secret", shouldHideInMenu: true } },
  { path: "/login" },
];

describe("buildMenu", () => {
  it("completes the paths, sorts the items and leaves out hidden pages", () => {
    expect(buildMenu(pages)).toMatchObject([
      { path: "/dashboard/index", title: "dashboard" },
      { path: "/users", title: "users", children: [
        { path: "/users/list" },
        { path: "/users/groups", children: [{ path: "/users/groups/all" }] },
      ] },
    ]);
  });

  it("takes over both icons of a page", () => {
    const icons = { icon: "user", activeIcon: "user-filled" };
    expect(buildMenu([{ path: "/profile", meta: { title: "profile", ...icons } }])).toMatchObject([icons]);
  });

  it("keeps the order of items without a number", () => {
    const menus = buildMenu(["b", "a", "c"].map(title => ({ path: `/${title}`, meta: { title } })));
    expect(menus.map(({ title }) => title)).toEqual(["b", "a", "c"]);
  });

  it("shows the page inside the layout the backend mode adds", () => {
    const [menu] = buildMenu([{ path: "/report", meta: { title: "Report", shouldShallowMenu: true }, children: [
      { path: "/report", meta: { title: "report" } },
    ] }]);
    expect(menu).toMatchObject({ path: "/report", title: "report" });
    expect(menu.children).toBeUndefined();
  });

  it("leaves the parent path out when asked to", () => {
    const [menu] = buildMenu([{ path: "/group", meta: { title: "group", shouldHidePathForChildrenRouter: true }, children: [
      { path: "page", meta: { title: "page" } },
    ] }]);
    expect(menu.children?.[0].path).toBe("/page");
  });

  it("does not change the pages", () => {
    const copy = structuredClone(pages);
    buildMenu(pages);
    expect(pages).toEqual(copy);
  });
});

describe("joinPath", () => {
  it.each([
    ["/a", "b", "/a/b"],
    ["/a/", "b", "/a/b"],
    ["/a", "/b", "/b"],
    ["/a", "", "/a"],
    ["/a", "https://example.test/b", "https://example.test/b"],
  ])("joins %s and %s", (parent, path, expected) => {
    expect(joinPath(parent, path)).toBe(expected);
  });
});

describe("matchPath", () => {
  it.each([
    ["/user", "/user", true],
    ["/user", "/user/", true],
    ["/user", "/users", false],
    ["/user/:id", "/user/1", true],
    ["/user/:id", "/user", false],
    ["/user/:id", "/user/1/edit", false],
    ["/user/:id/edit", "/user/1/edit", true],
    ["/user/:id?", "/user", true],
    ["/docs/:path(.*)*", "/docs/a/b", true],
    ["/a.b/:id", "/axb/1", false],
  ])("%s and %s: %s", (pattern, path, expected) => {
    expect(matchPath(pattern, path)).toBe(expected);
  });
});

describe("findMenuPath", () => {
  it("returns the item and everything above it", () => {
    expect(findMenuPath(buildMenu(pages), "/users/groups/all").map(({ title }) => title)).toEqual(["users", "groups", "all"]);
  });

  it("returns nothing for a page that is not in the menu", () => {
    expect(findMenuPath(buildMenu(pages), "/secret")).toEqual([]);
  });
});

describe("flattenMenu", () => {
  it("lists the pages with the titles above them", () => {
    expect(flattenMenu(buildMenu(pages))).toMatchObject([
      { path: "/dashboard/index", parentTitles: [] },
      { path: "/users/list", parentTitles: ["users"] },
      { path: "/users/groups/all", parentTitles: ["users", "groups"] },
    ]);
  });
});
