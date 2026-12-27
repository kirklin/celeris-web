/**
 * 打开一个新的浏览器窗口
 * Open a new browser window
 *
 * @param {string} url - 要在新窗口中打开的 URL
 * The URL to open in the new window
 *
 * @param {object} options - 打开窗口的选项
 * Options for opening the window
 * @param {string} options.target - 新窗口的名称或特殊选项，默认为 "_blank"
 * The name of the window, or one of the special targets. Default is "_blank"
 * @param {string} options.features - 新窗口的特性（大小，位置等），默认为 "noopener=yes,noreferrer=yes"
 * The features of the window (size, position and so on). Default is "noopener=yes,noreferrer=yes"
 */
export function openWindow(url: string, { target = "_blank", features = "noopener=yes,noreferrer=yes" }: {
  target?: "_blank" | "_self" | "_parent" | "_top";
  features?: string;
} = {}): void {
  window.open(url, target, features);
}

/**
 * Copy text to the clipboard. The promise rejects when the browser refuses.
 * 将文本复制到剪贴板。浏览器拒绝时，返回的 Promise 会被拒绝。
 */
export async function copyToClipboard(text: string): Promise<void> {
  try {
    // `navigator.clipboard` only exists in secure contexts (https or localhost)
    // `navigator.clipboard` 只存在于安全上下文（https 或 localhost）
    await navigator.clipboard.writeText(text);
  } catch (error) {
    if (!copyWithSelection(text)) {
      throw error;
    }
  }
}

/**
 * The way to copy before the Clipboard API, still needed on plain http
 * Clipboard API 出现之前的复制方式，http 页面仍然需要
 */
function copyWithSelection(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  const isCopied = document.execCommand("copy");
  textarea.remove();
  return isCopied;
}

/**
 * Checks if the current environment is macOS.
 * 检查当前环境是否为 macOS。
 */
export function isMacOS(): boolean {
  return typeof navigator !== "undefined" && navigator.userAgent.includes("Mac");
}
