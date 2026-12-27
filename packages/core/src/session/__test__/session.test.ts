import { beforeEach, describe, expect, it, vi } from "vitest";
import { createLoginRedirect, createRememberStorage, createSessionExpiryHandler, getLoginRedirect } from "../index";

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
    const redirect = createLoginRedirect("/dashboard?tab=1", "/login");
    expect(redirect).toBe("/dashboard?tab=1");
    expect(getLoginRedirect(redirect, "/login")).toBe("/dashboard?tab=1");
  });

  it.each([undefined, "/", "/login", "/login?redirect=%2Fa"])("does not remember %s", (from) => {
    expect(createLoginRedirect(from, "/login")).toBeUndefined();
  });

  it("remembers a page whose path only starts like the login page", () => {
    expect(createLoginRedirect("/login-records", "/login")).toBe("/login-records");
  });

  it.each([
    "https://example.test",
    "//example.test",
    "/\\example.test",
    "javascript:alert(1)",
    "/login",
    ["/a", "/b"],
    undefined,
  ])("ignores %s", (redirect) => {
    expect(getLoginRedirect(redirect, "/login")).toBeUndefined();
  });
});

describe("remember me", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", createStorage());
    vi.stubGlobal("sessionStorage", createStorage());
  });

  it("keeps the login in one storage only, whichever was chosen last", () => {
    const storage = createRememberStorage();
    storage.setItem("user", "a");
    expect([localStorage.getItem("user"), sessionStorage.getItem("user")]).toEqual(["a", null]);
    storage.setShouldRemember(false);
    storage.setItem("user", "b");
    expect([localStorage.getItem("user"), sessionStorage.getItem("user")]).toEqual([null, "b"]);
  });

  it("stays in the session after a reload", () => {
    sessionStorage.setItem("user", "a");
    const storage = createRememberStorage();
    expect(storage.getItem("user")).toBe("a");
    storage.setItem("user", "b");
    expect(localStorage.getItem("user")).toBeNull();
  });
});

describe("session expiry", () => {
  it("acts once for all the requests that fail together", async () => {
    let isLoggedIn = true;
    const onExpired = vi.fn(async () => {
      await Promise.resolve();
      isLoggedIn = false;
    });
    const handle = createSessionExpiryHandler({ isLoggedIn: () => isLoggedIn, onExpired });
    await Promise.all([handle(), handle(), handle()]);
    await handle();
    expect(onExpired).toHaveBeenCalledOnce();
  });

  it("works again after the next login", async () => {
    let isLoggedIn = true;
    const onExpired = vi.fn(() => {
      isLoggedIn = false;
    });
    const handle = createSessionExpiryHandler({ isLoggedIn: () => isLoggedIn, onExpired });
    await handle();
    isLoggedIn = true;
    await handle();
    expect(onExpired).toHaveBeenCalledTimes(2);
  });
});
