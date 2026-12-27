import type { PageNode } from "../../menu/types";
import { describe, expect, it } from "vitest";
import { hasPermission, resolveAccess } from "../index";

const pages: PageNode[] = [
  { path: "/home", meta: { title: "home" } },
  { path: "/permission", meta: { title: "permission" }, children: [
    { path: "a", meta: { title: "a", allowedRoles: ["admin"] } },
    { path: "b", meta: { title: "b", allowedRoles: ["user"] } },
  ] },
  { path: "/system", meta: { title: "system", allowedRoles: ["admin"] }, children: [
    { path: "log", meta: { title: "log" } },
  ] },
  { path: "/group", meta: { title: "group" }, children: [
    { path: "x", meta: { title: "x", allowedRoles: ["admin"] } },
  ] },
  { path: "/docs", meta: { title: "docs", shouldIgnoreRoute: true } },
];

describe("hasPermission", () => {
  const user = { roles: ["user"], codes: ["1000"] };

  it("checks roles in the frontend modes", () => {
    expect(hasPermission("user", { ...user, mode: "role" })).toBe(true);
    expect(hasPermission("admin", { ...user, mode: "role" })).toBe(false);
    expect(hasPermission(["admin", "user"], { ...user, mode: "route-mapping" })).toBe(true);
  });

  it("checks permission codes in the backend mode", () => {
    expect(hasPermission(["1000", "2000"], { ...user, mode: "backend" })).toBe(true);
    expect(hasPermission("user", { ...user, mode: "backend" })).toBe(false);
  });

  it("allows everyone when nothing is required, and nobody for an empty list", () => {
    expect(hasPermission(undefined, { ...user, mode: "role" })).toBe(true);
    expect(hasPermission([], { ...user, mode: "role" })).toBe(false);
  });
});

describe("resolveAccess", () => {
  it("removes what the role may not open, together with everything inside it", () => {
    const access = resolveAccess({ mode: "route-mapping", pages, roles: ["user"] });
    expect(access.pages.map(({ path }) => path)).toEqual(["/home", "/permission"]);
    expect(access.pages[1].children?.map(({ path }) => path)).toEqual(["b"]);
  });

  it("builds the menu from the pages, including the ones without a route", () => {
    const access = resolveAccess({ mode: "route-mapping", pages, roles: ["admin"] });
    expect(access.menus.map(({ path }) => path)).toEqual(["/home", "/permission", "/system", "/group", "/docs"]);
    expect(access.pages.map(({ path }) => path)).not.toContain("/docs");
  });

  it("filters the menu written by hand in the role mode", () => {
    const menus = [
      { path: "/system/log", title: "log" },
      { path: "/home", title: "home" },
      { path: "https://example.test", title: "site" },
      { path: "/more", title: "more", children: [{ path: "/permission/a", title: "a" }] },
    ];
    expect(resolveAccess({ mode: "role", pages, roles: ["user"], menus }).menus.map(({ title }) => title)).toEqual(["home", "site"]);
    expect(resolveAccess({ mode: "role", pages, roles: ["admin"], menus }).menus).toHaveLength(4);
  });

  it("leaves the pages of the server alone in the backend mode", () => {
    const access = resolveAccess({ mode: "backend", pages, roles: [] });
    expect(access.pages.map(({ path }) => path)).toEqual(["/home", "/permission", "/system", "/group"]);
  });
});
