import { HttpRequestError, HttpStatusConstants } from "@celeris/core/request";
import { getErrorMessage } from "@celeris/core/utils";

/**
 * Only a rejected account is about the password, a broken network is not
 * 只有账号被拒绝才提示密码错误，网络异常等情况显示实际原因
 */
export function getLoginErrorMessage(error: unknown, incorrectMessage: string): string {
  const isRejected = error instanceof HttpRequestError
    && (error.reason === "business" || error.status === HttpStatusConstants.Unauthorized);
  return isRejected ? incorrectMessage : getErrorMessage(error);
}
