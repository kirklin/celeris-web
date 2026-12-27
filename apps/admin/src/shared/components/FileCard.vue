<script setup lang="ts">
import type { PresetPrimaryColor } from "@celeris/theme";
import { formatFileSize } from "~/shared/formatFileSize";

const { name, url } = defineProps<{
  name: string;
  size: number;
  url?: string;
}>();

// The kind of file is told by the colour people know from their office apps
// 使用办公软件中常见的颜色区分文件类型
const COLORS: Record<string, PresetPrimaryColor> = { pdf: "red", xls: "green", xlsx: "green", csv: "green", ppt: "orangered", pptx: "orangered", doc: "celerisBlue", docx: "celerisBlue" };

const extension = computed(() => name.includes(".") ? name.split(".").at(-1)!.toLowerCase() : "");
const linkProps = computed(() => url ? { href: url, download: name } : {});
</script>

<template>
  <component :is="url ? 'a' : 'div'" v-bind="linkProps" class="flex w-64 max-w-full items-center gap-3 rounded-xl border border-border bg-panel p-3" :class="{ 'transition-colors hover:border-primary': url }">
    <AppTile icon="icon-[ca--file]" :color="COLORS[extension] ?? 'gray'" :size="36" />
    <span class="min-w-0 flex-1">
      <span class="block truncate" :title="name">{{ name }}</span>
      <span class="block text-xs text-muted-foreground">{{ formatFileSize(size) }}</span>
    </span>
    <CAIcon v-if="url" icon="icon-[ca--download]" class="text-muted-foreground" />
  </component>
</template>
