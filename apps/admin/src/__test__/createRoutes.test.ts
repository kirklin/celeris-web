import type { AppPage } from "~/shared/pages";
import { describe, expect, it, vi } from "vitest";
import { createRoutes } from "~/app/router/createRoutes";
import { featurePages } from "~/app/router/pages";

vi.mock("@kirklin/logger", async importOriginal => ({
  ...await importOriginal<typeof import("@kirklin/logger")>(),
  logger: { warn: vi.fn() },
}));

const component = async () => ({ default: {} });

function create(...pages: AppPage[]) {
  return createRoutes(pages).map(({ path, name, redirect }) => ({ path, name, redirect }));
}

async function load(page: AppPage) {
  const [route] = createRoutes([page]);
  return (route.component as () => Promise<{ default: { __file?: string; __name?: string } }>)();
}

describe("createRoutes", () => {
  it("flattens the tree and joins the paths", () => {
    const children = [{ path: "index", name: "UserList", component }, { path: "/user/:id", component }];
    expect(create({ path: "/user", children })).toEqual([
      { path: "/user", name: "/user", redirect: "/user/index" },
      { path: "/user/index", name: "UserList", redirect: undefined },
      { path: "/user/:id", name: "/user/:id", redirect: undefined },
    ]);
  });

  it("opens the page a group asks for, or else its first one", () => {
    const children = [{ path: "a", component }, { path: "b", component }];
    expect(create({ path: "/group", redirect: "/group/b", children })[0].redirect).toBe("/group/b");
    expect(create({ path: "/group", children })[0].redirect).toBe("/group/a");
  });

  it("skips a group without pages", () => {
    expect(create({ path: "/empty" }, { path: "/empty", children: [] })).toEqual([]);
  });

  it.each(["dashboard/DashboardPage", "/dashboard/DashboardPage.vue"])("finds the page the server calls %s", async (name) => {
    expect((await load({ path: "/a", component: name })).default.__name).toBe("DashboardPage");
  });

  it("shows the 404 page when the server names a page that does not exist", async () => {
    expect((await load({ path: "/a", component: "nothing/HerePage" })).default.__name).toBe("NotFoundPage");
  });

  it("shows embedded and external pages in the same place", async () => {
    expect((await load({ path: "/a", meta: { title: "a", iframeLink: "https://docs.test" } })).default.__name).toBe("IframePage");
    expect((await load({ path: "/a", meta: { title: "a", externalLink: "https://docs.test" } })).default.__name).toBe("IframePage");
  });

  it("gives every page of the app its own address and name", () => {
    const routes = create(...featurePages);
    expect(new Set(routes.map(({ path }) => path)).size).toBe(routes.length);
    expect(new Set(routes.map(({ name }) => name)).size).toBe(routes.length);
  });
});
