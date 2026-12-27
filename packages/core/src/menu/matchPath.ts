/**
 * Whether a path belongs to a page whose path may contain parameters, such as `/user/:id`
 * 判断路径是否属于某个页面，页面路径可以包含参数，例如 `/user/:id`
 */
export function matchPath(pattern: string, path: string): boolean {
  if (pattern === path) {
    return true;
  }
  if (!pattern.includes(":")) {
    return trimSlash(pattern) === trimSlash(path);
  }
  const source = trimSlash(pattern).split("/").filter(Boolean).map((segment) => {
    if (!segment.startsWith(":")) {
      return `/${segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`;
    }
    // `:path*`, `:path+` and `:path(.*)` take the rest of the address
    // `:path*`、`:path+` 和 `:path(.*)` 匹配地址中剩余的所有部分
    if (/[*+]$|\(\.\*\)/.test(segment)) {
      return "(?:/.*)?";
    }
    return segment.endsWith("?") ? "(?:/[^/]+)?" : "/[^/]+";
  }).join("");
  return new RegExp(`^${source}$`).test(trimSlash(path));
}

function trimSlash(path: string): string {
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}
