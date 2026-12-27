import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * Pack the packages the way they are published, install them into an empty project and use every entry.
 * Inside the workspace the packages are read from their source, so nothing else would notice a broken build.
 *
 * 按发布时的方式打包，安装到一个空项目中，并使用每个入口。
 * 工作区内直接读取源码，因此只有这样才能发现构建产物的问题。
 */
const root = join(import.meta.dirname, "..");
const project = mkdtempSync(join(tmpdir(), "celeris-packages-"));

const readJson = path => JSON.parse(readFileSync(path, "utf8"));
const write = (file, content) => writeFileSync(join(project, file), typeof content === "string" ? content : JSON.stringify(content));
const run = (command, args, cwd = project) => execFileSync(command, args, { cwd, stdio: "inherit" });

const packages = readdirSync(join(root, "packages"))
  .map(folder => join(root, "packages", folder))
  .map(folder => ({ folder, ...readJson(join(folder, "package.json")) }))
  .filter(({ private: isPrivate }) => !isPrivate);

// `@celeris/core/menu` and so on. Styles are not modules, so they are only looked up
// 例如 `@celeris/core/menu`。样式不是模块，因此只检查文件是否存在
const entries = packages.flatMap(({ name, publishConfig }) => Object.keys(publishConfig.exports).map(entry => name + entry.slice(1)));
const modules = entries.filter(entry => !/\.\w+$/.test(entry));

try {
  packages.forEach(({ folder }) => run("pnpm", ["pack", "--pack-destination", project], folder));

  // The packages depend on each other, and these versions are not on npm yet
  // 这些包互相依赖，而当前版本还没有发布到 npm
  const dependencies = Object.fromEntries(packages.map(({ name, version }) =>
    [name, `file:${join(project, `${name.slice(1).replace("/", "-")}-${version}.tgz`)}`]));
  write("package.json", { private: true, type: "module", dependencies });
  write("pnpm-workspace.yaml", { overrides: dependencies, autoInstallPeers: true });
  run("pnpm", ["install", "--ignore-scripts"]);

  write("index.js", [
    ...modules.map(entry => `await import("${entry}");`),
    ...entries.map(entry => `import.meta.resolve("${entry}");`),
    `console.log("All ${entries.length} entries work");`,
  ].join("\n"));
  run("node", ["index.js"]);

  write("types.ts", modules.map((entry, index) => `export * as entry${index} from "${entry}";`).join("\n"));
  run(join(root, "node_modules/.bin/tsc"), ["types.ts", "--noEmit", "--strict", "--skipLibCheck", "--module", "nodenext", "--target", "esnext", "--ignoreConfig"]);
} finally {
  rmSync(project, { recursive: true, force: true });
}
