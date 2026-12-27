import type { ProjectSetting } from "./defaultSetting";
import { defineStore } from "pinia";
import { DEFAULT_PROJECT_SETTING } from "./defaultSetting";

/**
 * How the app is laid out and behaves. The defaults are in `defaultSetting.ts`.
 * 应用的布局和行为设置，默认值见 `defaultSetting.ts`。
 */
export const useSettingStore = defineStore("APP_SETTING_STORE", () => {
  // Cloned, otherwise changing a setting would overwrite the defaults themselves
  // 必须克隆，否则修改设置时会改掉默认值本身
  const projectSetting = reactive<ProjectSetting>(structuredClone(DEFAULT_PROJECT_SETTING));

  return { projectSetting };
}, {
  persist: true,
});
