let count = 0;

/**
 * An ID that is unique on this page. The server will hand out real ones.
 * 在当前页面内唯一的 id，接入服务后由服务器生成。
 */
export function createLocalId(): string {
  return `local-${Date.now()}-${count++}`;
}
