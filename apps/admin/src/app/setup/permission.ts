import type { App } from "vue";
import { setupPermission as providePermission } from "@celeris/vue";
import { useAccessStore } from "~/stores/access";

/**
 * Let `<CAAuthority>` and `v-auth` ask the access store
 * 让 `<CAAuthority>` 和 `v-auth` 通过 access store 判断权限
 */
export function setupPermission(app: App): void {
  providePermission(app, required => useAccessStore().hasPermission(required));
}
