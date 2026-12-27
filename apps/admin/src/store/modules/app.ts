import type { HeaderSetting, MenuSetting, ProjectSetting, TransitionSetting } from "@celeris/types";
import { cloneDeep, deepMerge } from "@celeris/utils";
import { defineStore } from "pinia";
import { resetRouter } from "~/router";
import { DEFAULT_PROJECT_SETTING } from "~/setting/projectSetting";
import { APP_STORE_ID } from "../constants";

interface AppState {
  // project config
  projectSetting: ProjectSetting;
  // Page loading status
  pageLoading: boolean;
}

let pageLoadingTimeout: ReturnType<typeof setTimeout>;
export const useAppStore = defineStore(APP_STORE_ID, {
  persist: {
    pick: ["projectSetting"],
  },
  state: (): AppState => ({
    // Cloned, otherwise restoring the persisted state would overwrite the defaults themselves
    // 必须克隆，否则恢复持久化数据时会改掉默认值本身
    projectSetting: cloneDeep(DEFAULT_PROJECT_SETTING),
    pageLoading: false,
  }),
  getters: {
    getPageLoading(state): boolean {
      return state.pageLoading;
    },

    getProjectSetting(state): ProjectSetting {
      return state.projectSetting || ({} as ProjectSetting);
    },

    getMenuSetting(): MenuSetting {
      return this.getProjectSetting.menuSetting;
    },

    getHeaderSetting(): HeaderSetting {
      return this.getProjectSetting.headerSetting;
    },

    getTransitionSetting(): TransitionSetting {
      return this.getProjectSetting.transitionSetting;
    },

  },
  actions: {
    setPageLoading(loading: boolean): void {
      this.pageLoading = loading;
    },

    setProjectSetting(config: DeepPartial<ProjectSetting>): void {
      this.projectSetting = deepMerge(this.projectSetting || {}, config);
    },

    setMenuSetting(menuSetting: Partial<MenuSetting>): void {
      this.setProjectSetting({ menuSetting });
    },

    setHeaderSetting(headerSetting: Partial<HeaderSetting>): void {
      this.setProjectSetting({ headerSetting });
    },

    setTransitionSetting(transitionSetting: Partial<TransitionSetting>): void {
      this.setProjectSetting({ transitionSetting });
    },

    setPageLoadingAction(loading: boolean) {
      clearTimeout(pageLoadingTimeout);
      if (loading) {
        // Prevent flicker by delaying the setPageLoading call
        pageLoadingTimeout = setTimeout(() => {
          this.setPageLoading(loading);
        }, 50);
      } else {
        this.setPageLoading(loading);
      }
    },

    resetAPPState() {
      resetRouter();
      // The language belongs to the visitor, not to the account that logged out
      // 语言跟随访问者，不随账号退出而重置
      const { locale } = this.projectSetting;
      this.projectSetting = { ...cloneDeep(DEFAULT_PROJECT_SETTING), locale };
    },
  },
});

// Need to be used outside the setup
export function useAppStoreWithOut() {
  return useAppStore(store);
}
