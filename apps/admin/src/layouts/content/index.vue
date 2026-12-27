<script setup lang="ts">
import type { Component, VNode } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";
import { useAppSetting, useTransitionSetting } from "~/composables";
import { getTransitionName } from "~/layouts/transition";
import { useAppStore } from "~/store/modules/app";

defineOptions({
  name: "ContentLayout",
});
const { getShouldEnableTransition } = useTransitionSetting();
const { getShouldOpenKeepAlive } = useAppSetting();
const appStore = useAppStore();

// KeepAlive matches component names, but most pages are simply called "index".
// Each page is therefore wrapped in a component named after its route.
// KeepAlive 按组件名匹配，而大多数页面都叫 index，因此用以路由命名的组件包裹每个页面。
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
const cachedPages = computed(() => getShouldOpenKeepAlive.value ? [...keepAliveNames] : []);
</script>

<template>
  <NSpin :show="appStore.getPageLoading" class="h-full" content-class="h-full">
    <RouterView v-slot="{ Component: pageVNode, route: currentRoute }">
      <Transition
        appear mode="out-in"
        :name="getTransitionName({ route: currentRoute }, { enableTransition: getShouldEnableTransition })"
      >
        <KeepAlive :include="cachedPages">
          <Component :is="getPageWrapper(currentRoute)" v-if="pageVNode" :key="currentRoute.path" :page="pageVNode" />
        </KeepAlive>
      </Transition>
    </RouterView>
  </NSpin>
</template>
