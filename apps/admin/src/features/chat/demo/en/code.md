This function waits until the calls stop, then runs only the last one:

```ts
export function debounce<Args extends unknown[]>(callback: (...args: Args) => void, delay = 300) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: Args) => {
    clearTimeout(timer);
    timer = setTimeout(callback, delay, ...args);
  };
}
```

In a search box, the request is only sent after a pause of 300 ms:

```ts
const search = debounce((keyword: string) => fetchResults(keyword));
```

If VueUse is already installed, `useDebounceFn` does the same.
