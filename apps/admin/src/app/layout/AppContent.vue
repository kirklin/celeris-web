<script setup lang="ts">
import type { Component, VNode } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";
import { usePageLoading } from "~/app/setup/pageLoading";
import { useSettingStore } from "~/stores/setting";

const { projectSetting } = useSettingStore();
const { isPageLoading } = usePageLoading();

// KeepAlive matches component names, while routes are what the app thinks in.
// Each page is therefore wrapped in a component named after its route.
// KeepAlive 按组件名匹配，而应用以路由区分页面，因此用以路由命名的组件包裹每个页面。
const pageWrappers = new Map<string, Component>();
const keepAliveNames = reactive(new Set<string>());

function getPageWrapper(route: RouteLocationNormalizedLoaded): Component {
  const name = String(route.name ?? route.path);
  if (!pageWrappers.has(name)) {
    pageWrappers.set(name, defineComponent({
      name,
      props: { page: { type: Object as PropType<VNode>, default: undefined } },
      setup: props => () => props.page,
    }));
  }
  return pageWrappers.get(name)!;
}

const route = useRoute();
watch(() => route.name, (name) => {
  if (route.meta.shouldKeepAlive && name) {
    keepAliveNames.add(String(name));
  }
}, { immediate: true });

const cachedPages = computed(() => projectSetting.shouldOpenKeepAlive ? [...keepAliveNames] : []);

/**
 * The animation of a page: its own one, or else the one from the settings
 * 页面的切换动画：优先使用页面自身的设置，否则使用全局设置
 */
function getTransitionName({ meta }: RouteLocationNormalizedLoaded): string | undefined {
  const { shouldEnable, routerBasicTransition } = projectSetting.transitionSetting;
  return shouldEnable ? meta.transitionName ?? routerBasicTransition : undefined;
}
</script>

<template>
  <NSpin :show="isPageLoading" class="h-full" content-class="h-full">
    <RouterView v-slot="{ Component: pageVNode, route: currentRoute }">
      <Transition
        appear
        mode="out-in"
        :name="getTransitionName(currentRoute)"
        :css="projectSetting.transitionSetting.shouldEnable"
      >
        <KeepAlive :include="cachedPages">
          <component :is="getPageWrapper(currentRoute)" v-if="pageVNode" :key="currentRoute.path" :page="pageVNode" />
        </KeepAlive>
      </Transition>
    </RouterView>
  </NSpin>
</template>
