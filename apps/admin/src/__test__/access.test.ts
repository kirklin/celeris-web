import type { AppPage } from "~/shared/pages";
import { RoleConstants } from "@celeris/api/model";
import { PermissionModeConstants } from "@celeris/core/permission";
import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "~/shared/api";
import { useAccessStore } from "~/stores/access";
import { useSettingStore } from "~/stores/setting";
import { useUserStore } from "~/stores/user";

vi.hoisted(() => {
  vi.stubGlobal("localStorage", {});
  vi.stubGlobal("sessionStorage", {});
});

vi.mock("~/shared/api", () => ({ api: { fetchPermissionCodes: vi.fn(), fetchPages: vi.fn() } }));

const component = async () => ({ default: {} });
const pages: AppPage[] = [
  { path: "/home", component, meta: { title: "home" } },
  { path: "/admin", component, meta: { title: "admin", allowedRoles: [RoleConstants.ADMIN] } },
];

const paths = (items: { path: string }[]) => items.map(({ path }) => path);

beforeEach(() => {
  setActivePinia(createPinia());
  vi.mocked(api.fetchPermissionCodes).mockReset().mockResolvedValue(["1000"]);
  vi.mocked(api.fetchPages).mockReset().mockResolvedValue([{ path: "/server", component: "a/B", meta: { title: "server" } }]);
});

describe("access", () => {
  it("leaves out the pages of other roles, in the menu as well", async () => {
    const access = useAccessStore();
    useUserStore().roles = [RoleConstants.USER];
    await access.loadAccess(pages, []);
    expect(paths(access.pages)).toEqual(["/home"]);
    expect(paths(access.menus)).toEqual(["/home"]);
    expect(api.fetchPages).not.toHaveBeenCalled();

    useUserStore().roles = [RoleConstants.ADMIN];
    await access.loadAccess(pages, []);
    expect(paths(access.menus)).toEqual(["/home", "/admin"]);
  });

  it("takes the pages and the codes from the server in the backend mode", async () => {
    const access = useAccessStore();
    useUserStore().roles = [RoleConstants.USER];
    useSettingStore().projectSetting.permissionMode = PermissionModeConstants.BACKEND;
    await access.loadAccess(pages, []);
    expect(paths(access.menus)).toEqual(["/server"]);
    expect(access.hasPermission("1000")).toBe(true);
    expect(access.hasPermission(RoleConstants.USER)).toBe(false);
  });

  it("leaves the user without pages when the server cannot be reached", async () => {
    const access = useAccessStore();
    useSettingStore().projectSetting.permissionMode = PermissionModeConstants.BACKEND;
    vi.mocked(api.fetchPages).mockRejectedValue(new Error("offline"));
    await access.loadAccess(pages, []);
    expect(access.pages).toEqual([]);
    expect(access.isLoaded).toBe(true);
  });

  it("ignores an answer that arrives after a newer one or after logging out", async () => {
    const access = useAccessStore();
    const { projectSetting } = useSettingStore();
    projectSetting.permissionMode = PermissionModeConstants.BACKEND;
    const slowLoad = access.loadAccess(pages, []);
    projectSetting.permissionMode = PermissionModeConstants.ROUTE_MAPPING;
    await access.loadAccess(pages, []);
    await slowLoad;
    expect(paths(access.pages)).toEqual(["/home"]);

    projectSetting.permissionMode = PermissionModeConstants.BACKEND;
    const lateLoad = access.loadAccess(pages, []);
    access.resetAccessState();
    await lateLoad;
    expect(access.pages).toEqual([]);
    expect(access.isLoaded).toBe(false);
    expect(projectSetting.permissionMode).toBe(PermissionModeConstants.ROUTE_MAPPING);
  });
});
