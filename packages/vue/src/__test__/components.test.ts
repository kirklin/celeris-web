import { describe, expect, it } from "vitest";
import { createSSRApp, h, resolveDirective, withDirectives } from "vue";
import { renderToString } from "vue/server-renderer";
import { CAAuthority, CAIcon, CASegmented, setupPermission } from "../index";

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

describe("cASegmented", () => {
  it("is a labelled group of radio buttons with the current value checked", async () => {
    const options = [{ value: "day", label: "Day" }, { value: "week", label: "Week" }];
    const html = await render(CASegmented, { modelValue: "week", options, label: "Range" });
    expect(html).toContain("role=\"radiogroup\" aria-label=\"Range\"");
    const inputs = html.match(/<input[^>]*>/g)!;
    expect(inputs.map(input => input.includes(" checked"))).toEqual([false, true]);
    expect(new Set(inputs.map(input => input.match(/name="[^"]+"/)![0])).size).toBe(1);
  });
});

describe("cAIcon", () => {
  it("renders a class name from the stylesheet", async () => {
    expect(await render(CAIcon, { icon: "icon-[ca--user]" })).toContain("icon-[ca--user]");
  });

  it("renders nothing without an icon", async () => {
    expect(await render(CAIcon, {})).not.toContain("span");
  });
});
