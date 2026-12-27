<script setup lang="ts">
import type { Tab } from "@celeris/core/tabs";
import { findMenuPath } from "@celeris/core/menu";
import { useAccessStore } from "~/stores/access";
import { useTabStyle } from "./useTabStyle";

const { tab, isActive } = defineProps<{
  tab: Tab;
  isActive?: boolean;
  isPinned?: boolean;
}>();

defineEmits<{
  togglePin: [];
  close: [];
}>();

const { t } = useI18n();
const router = useRouter();
const accessStore = useAccessStore();
const tabStyle = useTabStyle();
const isConnected = computed(() => tabStyle.value === "connected");

// The same icons as in the menu. A page without one of its own has the icon of the group it is in
// 与菜单使用相同的图标，页面自身没有图标时使用所在分组的图标
const icon = computed(() => {
  const { path, meta } = router.resolve(tab.fullPath);
  const { icon, activeIcon } = meta.icon ? meta : findMenuPath(accessStore.menus, meta.currentActiveMenu ?? path).findLast(menu => menu.icon) ?? {};
  return isActive ? activeIcon ?? icon : icon;
});
</script>

<template>
  <!-- A connected tab has the colour of the page and reaches down to it, a floating one is a block of its own -->
  <!-- 相连的标签页与页面颜色相同并延伸到页面，悬浮的标签页是一个独立的区块 -->
  <div class="relative flex h-full shrink-0 items-center px-1" :class="{ 'connected-tab rounded-t-xl bg-(--page)': isActive && isConnected }">
    <!-- Hidden buttons keep their place, so nothing moves under the pointer. Only the colours depend on the style, -->
    <!-- so nothing moves either between pages with different ones -->
    <!-- 按钮隐藏时仍然占位，鼠标经过时不会移动。两种样式只有颜色不同，在样式不同的页面之间切换时也不会移动 -->
    <div
      class="group relative h-8 rounded-lg transition-colors"
      :class="[isActive ? 'font-medium' : 'text-muted-foreground hover:bg-hover hover:text-foreground', { 'bg-panel shadow-block': isActive && !isConnected }]"
    >
      <RouterLink :to="tab.fullPath" class="flex h-full min-w-28 items-center gap-2 rounded-lg pr-8 pl-2.5" :aria-current="isActive ? 'page' : undefined">
        <CAIcon v-if="icon" :icon="icon" class="transition-opacity group-focus-within:opacity-0 group-hover:opacity-0 pointer-coarse:opacity-0" :class="{ 'text-link': isActive }" />
        <span class="max-w-40 truncate">{{ t(tab.title) }}</span>
      </RouterLink>
      <button
        type="button"
        :title="t(isPinned ? 'layout.unpinTab' : 'layout.pinTab')"
        :aria-label="t(isPinned ? 'layout.unpinTab' : 'layout.pinTab')"
        class="absolute inset-y-1 left-1.5 flex w-6 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-hover hover:text-foreground pointer-coarse:opacity-100"
        @click="$emit('togglePin')"
      >
        <CAIcon :icon="isPinned ? 'icon-[ca--pin-filled]' : 'icon-[ca--pin]'" class="text-base!" />
      </button>
      <button
        v-if="!isPinned"
        type="button"
        :title="t('common.close')"
        :aria-label="t('common.close')"
        class="absolute inset-y-1 right-1 flex w-6 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-hover hover:text-foreground pointer-coarse:opacity-100"
        @click="$emit('close')"
      >
        <CAIcon icon="icon-[ca--close]" class="text-sm!" />
      </button>
    </div>
  </div>
</template>

<style scoped>
/*
 * The corners between the tab and the page curve the other way round
 * 标签页与页面之间的转角为反向圆角
 */
.connected-tab::before,
.connected-tab::after {
  position: absolute;
  bottom: 0;
  width: 0.75rem;
  height: 0.75rem;
  background: radial-gradient(circle at var(--corner) 0, transparent 0.7rem, var(--page) 0.75rem);
  content: "";
  pointer-events: none;
}

.connected-tab::before {
  --corner: 0%;
  right: 100%;
}

.connected-tab::after {
  --corner: 100%;
  left: 100%;
}
</style>
