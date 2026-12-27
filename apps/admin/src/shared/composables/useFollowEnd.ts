import type { MaybeRefOrGetter } from "vue";

/**
 * Keep the end of a growing list in view, unless the user is reading further up
 * 列表内容增加时始终显示末尾，用户向上翻阅时除外
 * @param scroller The element that scrolls 可滚动的元素
 * @param content What grows inside of it 内部会变高的内容
 */
export function useFollowEnd(scroller: MaybeRefOrGetter<HTMLElement | null | undefined>, content: MaybeRefOrGetter<HTMLElement | null | undefined>) {
  const isFollowing = ref(true);

  function scrollToEnd(): void {
    isFollowing.value = true;
    toValue(scroller)?.scrollTo({ top: toValue(scroller)!.scrollHeight });
  }

  // Also covers pictures that load late, an input box that grows, and a page that comes back into view
  // 图片延迟加载、输入框变高或返回页面时同样有效
  useResizeObserver([() => toValue(scroller), () => toValue(content)], () => {
    if (isFollowing.value) {
      scrollToEnd();
    }
  });

  useEventListener(scroller, "scroll", () => {
    const { scrollHeight, scrollTop, clientHeight } = toValue(scroller)!;
    isFollowing.value = scrollHeight - scrollTop - clientHeight < 80;
  }, { passive: true });

  return { isFollowing, scrollToEnd };
}
