import type { LoginParams } from "@celeris/api/model";
import { getLoginRedirect } from "@celeris/core/session";
import { PageConstants } from "~/shared/constants";
import { useUserStore } from "~/stores/user";
import { getLoginErrorMessage } from "./getLoginErrorMessage";

/**
 * Log in, then open the page the user came for
 * 登录，然后打开用户原本要访问的页面
 */
export function useLogin() {
  const { t } = useI18n();
  const route = useRoute();
  const router = useRouter();
  const message = useMessage();
  const userStore = useUserStore();
  const isLoading = ref(false);

  async function login(params: LoginParams, shouldRemember: boolean): Promise<void> {
    isLoading.value = true;
    try {
      const { fullName, username } = await userStore.login(params, shouldRemember);
      await router.replace(getLoginRedirect(route.query.redirect, PageConstants.BASE_LOGIN) ?? PageConstants.ROOT);
      message.success(t("login.welcomeBack", { name: fullName ?? username }));
    } catch (error) {
      message.error(getLoginErrorMessage(error, t("login.incorrectAccount")));
    } finally {
      isLoading.value = false;
    }
  }

  return { isLoading, login };
}
