import { copyToClipboard } from "@celeris/core/utils";

/**
 * Copy a text and tell the user how it went
 * 复制文本，并提示用户结果
 */
export function useCopy() {
  const { t } = useI18n();
  const message = useMessage();

  function handleSuccess() {
    message.success(t("common.copySuccess"));
  }

  function handleError() {
    message.error(t("common.copyError"));
  }

  function copy(text: string) {
    return copyToClipboard(text).then(handleSuccess, handleError);
  }

  return { copy, handleSuccess, handleError };
}
