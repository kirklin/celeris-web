import type { GlobEnvConfig } from "@celeris/core/env";
import { createStorageName } from "@celeris/core/env";
import { createPinia } from "pinia";
import { createPersistedState } from "pinia-plugin-persistedstate";
import { version } from "../../package.json";

/**
 * Create the store container. What a store keeps in the browser is named after the app, its mode and its version.
 * 创建 store 容器。store 保存在浏览器中的数据以应用名称、模式和版本号命名。
 * @link https://prazdevs.github.io/pinia-plugin-persistedstate/
 */
export function createStore() {
  const keyPrefix = createStorageName(import.meta.env as unknown as GlobEnvConfig, version);

  return createPinia().use(createPersistedState({
    storage: localStorage,
    key: id => `${keyPrefix}_${id}`,
  }));
}
