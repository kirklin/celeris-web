import type { Router } from "vue-router";
import { useAppStoreWithOut } from "~/store/modules/app";
import { useUserStoreWithOut } from "~/store/modules/user";

export function createPageLoadingGuard(router: Router) {
  const userStore = useUserStoreWithOut();
  const appStore = useAppStoreWithOut();
  const { getShouldEnableTransition, getShouldOpenPageLoading } = useTransitionSetting();

  router.beforeEach((to) => {
    if (!userStore.getToken) {
      return true;
    }
    if (to.meta.loaded) {
      return true;
    }

    if (toValue(getShouldEnableTransition) && toValue(getShouldOpenPageLoading)) {
      appStore.setPageLoadingAction(true);
      return true;
    }

    return true;
  });

  router.afterEach(() => {
    appStore.setPageLoadingAction(false);
  });
}
