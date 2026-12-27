import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "../../../..");
const icons = readdirSync(join(root, "packages/theme/icons")).map(file => file.replace(".svg", "")).sort();

function readSources(folder: string): string {
  return readdirSync(join(root, folder), { recursive: true, encoding: "utf8" })
    .filter(file => /\.(?:vue|ts|css)$/.test(file) && !file.includes("__test__"))
    .map(file => readFileSync(join(root, folder, file), "utf8"))
    .join("\n");
}

describe("icons", () => {
  it("includes the whole set in the stylesheet, the server may ask for any of them", () => {
    const styles = readFileSync(join(root, "apps/admin/src/app/styles/index.css"), "utf8");
    expect(styles.match(/icon-\[ca--\{([^}]*)\}\]/)?.[1].split(",")).toEqual(icons);
  });

  // Tailwind skips a class it can't find, the icon would just be missing
  // Tailwind 会忽略找不到的类名，图标会直接消失
  it("only uses icons that exist", () => {
    const sources = ["apps/admin/src", "packages/vue/src", "services/admin/data"].map(readSources).join("\n");
    const used = [...sources.matchAll(/icon-\[ca--([a-z-]+)\]|"ca:([a-z-]+)"/g)].map(([, className, name]) => className ?? name);
    expect(used.length).toBeGreaterThan(0);
    expect([...new Set(used)].filter(name => !icons.includes(name))).toEqual([]);
  });
});
