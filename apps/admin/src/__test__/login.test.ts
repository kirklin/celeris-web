import { beforeEach, describe, expect, it, vi } from "vitest";
import { createLoginLocation, getLoginRedirect } from "~/router/utils";

function createStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
  };
}

describe("login redirect", () => {
  it("remembers the page the user came from, with its query", () => {
    const location = createLoginLocation("/dashboard?tab=1");
    expect(location).toMatchObject({ path: "/login", query: { redirect: "/dashboard?tab=1" } });
    expect(getLoginRedirect(location as any)).toBe("/dashboard?tab=1");
  });

  it.each([undefined, "/", "/login?redirect=%2Fa"])("does not remember %s", (from) => {
    expect(createLoginLocation(from)).toMatchObject({ query: undefined });
  });

  it.each(["https://example.test", ["/a", "/b"], undefined])("ignores %s", (redirect) => {
    expect(getLoginRedirect({ query: { redirect } } as any)).toBeUndefined();
  });
});

describe("remember me", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal("localStorage", createStorage());
    vi.stubGlobal("sessionStorage", createStorage());
  });

  it("keeps the login in one storage only, whichever was chosen last", async () => {
    const { loginStorage, setShouldRememberLogin } = await import("~/store/plugin/loginStorage");
    loginStorage.setItem("user", "a");
    expect([localStorage.getItem("user"), sessionStorage.getItem("user")]).toEqual(["a", null]);
    setShouldRememberLogin(false);
    loginStorage.setItem("user", "b");
    expect([localStorage.getItem("user"), sessionStorage.getItem("user")]).toEqual([null, "b"]);
  });

  it("stays in the session after a reload", async () => {
    sessionStorage.setItem("user", "a");
    const { loginStorage } = await import("~/store/plugin/loginStorage");
    expect(loginStorage.getItem("user")).toBe("a");
    loginStorage.setItem("user", "b");
    expect(localStorage.getItem("user")).toBeNull();
  });
});
