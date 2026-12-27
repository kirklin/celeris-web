<script setup lang="ts">
import type { MenuItem } from "@celeris/core/menu";
import type { MenuOption } from "naive-ui";
import { findMenuPath } from "@celeris/core/menu";
import { renderIcon } from "@celeris/vue";
import { RouterLink } from "vue-router";
import { useAccessStore } from "~/stores/access";

defineProps<{
  isCollapsed?: boolean;
}>();

const { t } = useI18n();
const route = useRoute();
const accessStore = useAccessStore();

// A page that is not in the menu can name the item to highlight instead
// 不在菜单中的页面可以指定需要高亮的菜单项
const activePath = computed(() => findMenuPath(accessStore.menus, route.meta.currentActiveMenu ?? route.path));
const activeKey = computed(() => activePath.value.at(-1)?.path ?? null);
const options = computed(() => accessStore.menus.map(createOption));

// The groups the user opened, plus the one the current page is in
// 用户展开的分组，以及当前页面所在的分组
const expandedKeys = ref<string[]>([]);
watch(activePath, (path) => {
  expandedKeys.value = [...new Set([...expandedKeys.value, ...path.slice(0, -1).map(menu => menu.path)])];
}, { immediate: true });

function createOption({ path, title, icon, children }: MenuItem): MenuOption {
  return {
    key: path,
    icon: renderIcon(icon),
    children: children?.map(createOption),
    // A real link, so that it can be opened in a new browser tab
    // 使用真实链接，可以在浏览器新标签页中打开
    label: () => children ? t(title) : h(RouterLink, { to: path }, () => t(title)),
  };
}
</script>

<template>
  <NMenu
    v-model:expanded-keys="expandedKeys"
    :value="activeKey"
    :options="options"
    :collapsed="isCollapsed"
    :collapsed-width="56"
    :collapsed-icon-size="18"
    :icon-size="18"
    :root-indent="20"
    :indent="26"
    class="pt-0! pb-2!"
  />
</template>
