import type { Directive } from "vue";
import { copyToClipboard } from "@celeris/core/utils";

export interface CopyOptions {
  text: string;
  /**
   * Called after copying, for telling the user
   * 复制完成后调用，用于提示用户
   */
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
}

const optionsMap = new WeakMap<HTMLElement, CopyOptions>();

function handleClick(this: HTMLElement) {
  const { text, onSuccess, onError } = optionsMap.get(this) ?? {};
  if (text) {
    copyToClipboard(text).then(onSuccess, onError);
  }
}

function setOptions(el: HTMLElement, value: string | CopyOptions) {
  optionsMap.set(el, typeof value === "string" ? { text: value } : value);
}

/**
 * Copies text to the clipboard when the element is clicked
 * 点击元素时将文本复制到剪贴板
 * @example v-copy="text"
 * @example v-copy="{ text, onSuccess }"
 */
export const vCopy: Directive<HTMLElement, string | CopyOptions> = {
  mounted(el, { value }) {
    setOptions(el, value);
    el.addEventListener("click", handleClick);
  },
  updated(el, { value }) {
    setOptions(el, value);
  },
  beforeUnmount(el) {
    el.removeEventListener("click", handleClick);
  },
};
