import type { GlobEnvConfig } from "../index";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createStorageName, getAppConfigFileName, getAppGlobalConfig } from "../index";

const env = { DEV: false, MODE: "production", VITE_GLOB_APP_SHORT_NAME: "Demo_App", VITE_GLOB_API_URL: "/api" } as GlobEnvConfig;

afterEach(() => vi.unstubAllGlobals());

describe("app configuration", () => {
  it("uses the values of the build when `_app.config.js` is missing", () => {
    vi.stubGlobal("window", {});
    expect(getAppGlobalConfig(env).API_URL).toBe("/api");
  });

  it("prefers the values of `_app.config.js` in production", () => {
    vi.stubGlobal("window", { [getAppConfigFileName(env)]: { VITE_GLOB_API_URL: "/v2" } });
    expect(getAppGlobalConfig(env)).toMatchObject({ API_URL: "/v2", APP_SHORT_NAME: "Demo_App" });
    expect(getAppGlobalConfig({ ...env, DEV: true }).API_URL).toBe("/api");
  });

  it("keeps the saved data of two versions apart", () => {
    expect(createStorageName(env, "1.0.0")).toBe("DEMO_APP_PRODUCTION_1.0.0_");
    expect(createStorageName(env, "1.0.1")).not.toBe(createStorageName(env, "1.0.0"));
  });
});
