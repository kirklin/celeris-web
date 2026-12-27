下面的函数会在停止调用一段时间后，只执行最后一次：

```ts
export function debounce<Args extends unknown[]>(callback: (...args: Args) => void, delay = 300) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: Args) => {
    clearTimeout(timer);
    timer = setTimeout(callback, delay, ...args);
  };
}
```

用于搜索框时，输入停顿 300 毫秒后才会发送请求：

```ts
const search = debounce((keyword: string) => fetchResults(keyword));
```

如果项目中已经安装 VueUse，可以直接使用 `useDebounceFn`。
