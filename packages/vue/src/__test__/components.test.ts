import { describe, expect, it } from "vitest";
import { createSSRApp, h, resolveDirective, withDirectives } from "vue";
import { renderToString } from "vue/server-renderer";
import { CAAuthority, CAIcon, setupPermission } from "../index";

function render(component: Parameters<typeof h>[0], props: Record<string, unknown>, roles?: string[]) {
  const app = createSSRApp({ render: () => h(component as any, props, () => "secret") });
  if (roles) {
    setupPermission(app, required => required === undefined || [required].flat().some(role => roles.includes(role)));
  }
  return renderToString(app);
}

describe("cAAuthority", () => {
  it("shows the content to users with permission only", async () => {
    expect(await render(CAAuthority, { value: "admin" }, ["admin"])).toContain("secret");
    expect(await render(CAAuthority, { value: ["admin", "user"] }, ["user"])).toContain("secret");
    expect(await render(CAAuthority, { value: "admin" }, ["user"])).not.toContain("secret");
    expect(await render(CAAuthority, {}, [])).toContain("secret");
  });
});

describe("setupPermission", () => {
  it("registers the v-auth directive", async () => {
    const app = createSSRApp({
      setup: () => () => withDirectives(h("button", "delete"), [[resolveDirective("auth")!, "admin"]]),
    });
    setupPermission(app, () => true);
    expect(await renderToString(app)).toContain("delete");
  });
});

describe("cAIcon", () => {
  it("renders a class name from the stylesheet", async () => {
    expect(await render(CAIcon, { icon: "icon-[tabler--user]" })).toContain("icon-[tabler--user]");
  });

  it("renders nothing without an icon", async () => {
    expect(await render(CAIcon, {})).not.toContain("span");
  });
});
