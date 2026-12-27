import { isMacOS } from "@celeris/core/utils";

export const useSearchDialog = createGlobalState(() => {
  const isOpen = ref(false);
  const shortcut = isMacOS() ? "⌘K" : "Ctrl K";

  function open() {
    isOpen.value = true;
  }

  function close() {
    isOpen.value = false;
  }

  return { isOpen, shortcut, open, close };
});
