/**
 * What the link to this page asks for, such as the form to open. It travels in the history instead of the address,
 * because every address gets a tab of its own. It is only read once, so a reload doesn't repeat it.
 * 打开本页面的链接所附带的要求，例如要打开的表单。通过历史记录而不是地址传递，因为每个地址都会占用一个标签页。
 * 只读取一次，刷新页面时不会重复执行。
 */
export function useEntryState<T extends Record<string, string>>(): Partial<T> {
  const { entry, ...state } = history.state ?? {};
  history.replaceState(state, "");
  return entry ?? {};
}

/**
 * The `state` of a link that a page reads with `useEntryState`
 * 链接的 `state` 参数，页面通过 `useEntryState` 读取
 */
export function createEntryState(entry: Record<string, string>) {
  return { entry };
}
