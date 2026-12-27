import type { GlobEnvConfig } from "@celeris/core/env";
import { getAppGlobalConfig } from "@celeris/core/env";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createConfigSource } from "../plugins/generateConfig.ts";

const env = {
  MODE: "production",
  DEV: false,
  VITE_PORT: 8888,
  VITE_PROXY: "[[\"/api\",\"http://localhost:8899\"]]",
  VITE_GLOB_APP_TITLE: "My \"new\" app",
  VITE_GLOB_APP_SHORT_NAME: "My_App",
  VITE_GLOB_API_URL: "/api",
};

function loadInBrowser(source: string) {
  const window = {};
  // eslint-disable-next-line no-new-func
  new Function("window", source)(window);
  vi.stubGlobal("window", window);
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("_app.config.js", () => {
  it.each(["My_App", "Celeris Web", "应用-1", "a\"b"])("is found by the app when it is named %s", (name) => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const built = { ...env, VITE_GLOB_APP_SHORT_NAME: name };
    loadInBrowser(createConfigSource({ ...built, VITE_GLOB_API_URL: "/changed" }));
    expect(getAppGlobalConfig(built as unknown as GlobEnvConfig)).toMatchObject({
      APP_TITLE: "My \"new\" app",
      APP_SHORT_NAME: name,
      API_URL: "/changed",
    });
  });

  it("only contains the public variables", () => {
    const source = createConfigSource(env);
    expect(source).toContain("VITE_GLOB_API_URL");
    expect(source).not.toMatch(/VITE_PORT|VITE_PROXY|MODE/);
  });

  it("falls back to the values of the build when the file is missing", () => {
    vi.stubGlobal("window", {});
    expect(getAppGlobalConfig(env as unknown as GlobEnvConfig).API_URL).toBe("/api");
  });
});
