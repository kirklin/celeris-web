/**
 * Whether the string is a complete http or https address
 * 判断字符串是否为完整的 http 或 https 地址
 */
export function isHttpUrl(path: string): boolean {
  try {
    const { protocol } = new URL(path);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}
