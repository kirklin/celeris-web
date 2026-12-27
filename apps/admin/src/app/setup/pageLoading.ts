/**
 * Whether a page is being loaded, shown by the content panel
 * 页面是否正在加载，由内容面板展示
 */
export const usePageLoading = createGlobalState(() => {
  const isPageLoading = ref(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  function startPageLoading() {
    clearTimeout(timer);
    // Most pages are there within this time, so nothing flickers
    // 多数页面在此时间内即可加载完成，避免闪烁
    timer = setTimeout(() => {
      isPageLoading.value = true;
    }, 150);
  }

  function finishPageLoading() {
    clearTimeout(timer);
    isPageLoading.value = false;
  }

  return { isPageLoading, startPageLoading, finishPageLoading };
});
