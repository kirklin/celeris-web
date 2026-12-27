<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";

const props = defineProps<{
  /**
   * A Tailwind class such as `icon-[tabler--user]`, or an Iconify name such as `tabler:user`.
   * Classes are part of the stylesheet. Names are downloaded when the icon is shown, for icons only the server knows.
   * Tailwind 类名（例如 `icon-[tabler--user]`）或 Iconify 名称（例如 `tabler:user`）。
   * 类名会直接打包进样式；名称在显示时才下载，用于只有后端才知道的图标。
   */
  icon?: string;
}>();

const isClassName = computed(() => props.icon?.startsWith("icon-["));

// Only needed for icons sent by the server
// 只有后端返回的图标才需要
const RemoteIcon = defineAsyncComponent(() => import("@iconify/vue").then(({ Icon }) => Icon));
</script>

<template>
  <span v-if="isClassName" :class="icon" class="shrink-0 text-[1.25em]" aria-hidden="true" />
  <RemoteIcon v-else-if="icon" :icon="icon" class="shrink-0" width="1.25em" height="1.25em" aria-hidden="true" />
</template>
