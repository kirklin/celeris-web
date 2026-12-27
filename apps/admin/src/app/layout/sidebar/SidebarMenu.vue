<script setup lang="ts">
import type { MenuItem } from "@celeris/core/menu";
import type { MenuOption } from "naive-ui";
import { findMenuPath } from "@celeris/core/menu";
import { CAIcon, useThemeTokens } from "@celeris/vue";
import { RouterLink } from "vue-router";
import { useAccessStore } from "~/stores/access";
import { useApprovalStore } from "~/stores/approval";
import { useMessageStore } from "~/stores/message";

const { isCollapsed } = defineProps<{
  isCollapsed?: boolean;
}>();

const { t } = useI18n();
const route = useRoute();
const accessStore = useAccessStore();
const messageStore = useMessageStore();
const approvalStore = useApprovalStore();
const tokens = useThemeTokens();

// The menu lies on the frame, so the selected item looks like a piece of the page
// 菜单位于底框上，因此选中项使用与页面区块相同的外观
const themeOverrides = computed(() => {
  const { panel, foreground, subtleForeground, link } = tokens.value;
  return {
    borderRadius: "8px",
    itemColorActive: panel,
    itemColorActiveHover: panel,
    itemColorActiveCollapsed: panel,
    itemTextColorActive: foreground,
    itemTextColorActiveHover: foreground,
    itemTextColorChildActive: foreground,
    itemTextColorChildActiveHover: foreground,
    itemIconColorActive: link,
    itemIconColorActiveHover: link,
    arrowColorChildActive: subtleForeground,
    arrowColorChildActiveHover: subtleForeground,
  };
});

// A page that is not in the menu can name the item to highlight instead
// 不在菜单中的页面可以指定需要高亮的菜单项
const activePath = computed(() => findMenuPath(accessStore.menus, route.meta.currentActiveMenu ?? route.path));
const activeKey = computed(() => activePath.value.at(-1)?.path ?? null);
const options = computed(() => accessStore.menus.map(createOption));

// What waits for the user, by menu item
// 各菜单项中等待用户处理的数量
const badges = computed<Record<string, number>>(() => ({
  "/message/index": messageStore.unreadCount,
  "/approval/index": approvalStore.waitingForMe.length,
}));

// The groups the user opened, plus the one the current page is in
// 用户展开的分组，以及当前页面所在的分组
const expandedKeys = ref<string[]>([]);
watch(activePath, (path) => {
  expandedKeys.value = [...new Set([...expandedKeys.value, ...path.slice(0, -1).map(menu => menu.path)])];
}, { immediate: true });

function createOption(menu: MenuItem): MenuOption {
  const { path, title, icon, children } = menu;
  return {
    key: path,
    icon: icon ? () => renderMenuIcon(menu) : undefined,
    children: children?.map(createOption),
    // A real link, so that it can be opened in a new browser tab
    // 使用真实链接，可以在浏览器新标签页中打开
    label: () => children
      ? t(title)
      : h(RouterLink, { to: path, class: "flex! items-center gap-2" }, () => [
          h("span", { class: "min-w-0 flex-1 truncate" }, t(title)),
          badges.value[path] ? h("span", { class: "text-sm font-normal text-error tabular-nums" }, badges.value[path] > 99 ? "99+" : badges.value[path]) : null,
        ]),
  };
}

/**
 * Without the label there is only room for a dot
 * 菜单收起后没有文字，只显示圆点
 */
function renderMenuIcon(menu: MenuItem) {
  return h("span", { class: "relative flex" }, [
    h(CAIcon, { icon: getIcon(menu), class: "text-[1em]!" }),
    isCollapsed && badges.value[menu.path] ? h("span", { class: "absolute -top-0.5 -right-0.5 size-2 rounded-full bg-error" }) : null,
  ]);
}

/**
 * The icon changes along the whole way to the current page, so that a closed group shows where it is
 * 通往当前页面的各级菜单都会更换图标，这样分组收起时也能看出当前位置
 */
function getIcon({ path, icon, activeIcon }: MenuItem): string | undefined {
  return activePath.value.some(menu => menu.path === path) ? activeIcon ?? icon : icon;
}
</script>

<template>
  <NMenu
    v-model:expanded-keys="expandedKeys"
    :value="activeKey"
    :options="options"
    :theme-overrides="themeOverrides"
    :collapsed="isCollapsed"
    :collapsed-width="56"
    :collapsed-icon-size="18"
    :icon-size="18"
    :root-indent="20"
    :indent="26"
    class="pt-0! pb-2!"
  />
</template>
