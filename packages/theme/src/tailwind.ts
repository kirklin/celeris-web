import { fileURLToPath } from "node:url";
import iconify from "@iconify/tailwind4";

/**
 * The folder with the icon set, one SVG file per icon. The path is the same from `src` and from `dist`.
 * 图标集所在的目录，每个 SVG 文件是一个图标。从 `src` 和 `dist` 出发的路径相同。
 */
const iconFolder = fileURLToPath(new URL("../icons", import.meta.url));

/**
 * Tailwind plugin that turns the icon set into classes, such as `icon-[ca--user]` for `icons/user.svg`.
 * Sets from Iconify work too, `icon-[tabler--user]` for example, once their `@iconify-json/*` package is installed.
 *
 * 将图标集转换为类名的 Tailwind 插件，例如 `icons/user.svg` 对应 `icon-[ca--user]`。
 * 安装对应的 `@iconify-json/*` 包后，也可以使用 Iconify 的其他图标集，例如 `icon-[tabler--user]`。
 */
export default iconify({ "icon-sets": `from-folder(ca, ${iconFolder})` });
