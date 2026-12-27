<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";

const props = defineProps<{
  /**
   * A Tailwind class such as `icon-[ca--user]`, or a name such as `ca:user`, which is what a server sends.
   * The icon set of the theme is part of the stylesheet. Icons from other sets are downloaded from Iconify when they are shown.
   * Tailwind 类名（例如 `icon-[ca--user]`）或图标名称（例如 `ca:user`，通常由后端返回）。
   * 主题自带的图标集已打包进样式；其他图标集的图标在显示时才从 Iconify 下载。
   */
  icon?: string;
}>();

const className = computed(() => {
  if (props.icon?.startsWith("ca:")) {
    return `icon-[ca--${props.icon.slice(3)}]`;
  }
  return props.icon?.startsWith("icon-[") ? props.icon : undefined;
});

// Only needed for icons of other sets
// 只有其他图标集的图标才需要
const RemoteIcon = defineAsyncComponent(() => import("@iconify/vue").then(({ Icon }) => Icon));
</script>

<template>
  <span v-if="className" :class="className" class="shrink-0 text-[18px]" aria-hidden="true" />
  <RemoteIcon v-else-if="icon" :icon="icon" class="shrink-0 text-[18px]" aria-hidden="true" />
</template>
