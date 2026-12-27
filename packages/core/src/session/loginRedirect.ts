/**
 * The page to come back to after logging in, or `undefined` when there is none worth remembering
 * 登录后要返回的页面；没有必要记住时返回 `undefined`
 *
 * @param from The full path the user came from 用户来自的完整路径
 * @param loginPath The path of the login page 登录页路径
 */
export function createLoginRedirect(from: string | undefined, loginPath: string): string | undefined {
  return from && from !== "/" && !isSamePage(from, loginPath) ? from : undefined;
}

/**
 * Read the page to come back to from the address of the login page.
 * Anyone can put anything there, so only paths of this app are accepted.
 * 从登录页地址中读取要返回的页面。
 * 该参数可以被任意填写，因此只接受本应用的路径。
 */
export function getLoginRedirect(redirect: unknown, loginPath: string): string | undefined {
  if (typeof redirect !== "string" || !isInternalPath(redirect) || isSamePage(redirect, loginPath)) {
    return undefined;
  }
  return redirect;
}

/**
 * `//example.test` and `/\example.test` are other sites, even though they start with a slash
 * `//example.test` 和 `/\example.test` 虽然以斜杠开头，但指向其他网站
 */
function isInternalPath(path: string): boolean {
  return /^\/(?![/\\])/.test(path);
}

function isSamePage(fullPath: string, path: string): boolean {
  return fullPath.split(/[?#]/)[0] === path;
}
