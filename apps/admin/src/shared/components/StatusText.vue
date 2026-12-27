<script setup lang="ts">
type StatusTone = "success" | "warning" | "error" | "neutral";

const { tone } = defineProps<{
  tone: StatusTone;
  text: string;
  icon?: string;
}>();

const DEFAULT_ICONS: Record<StatusTone, string> = {
  success: "icon-[ca--success]",
  warning: "icon-[ca--clock]",
  error: "icon-[ca--error]",
  neutral: "icon-[ca--undo]",
};
const COLORS: Record<StatusTone, string> = {
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  neutral: "text-subtle-foreground",
};
</script>

<template>
  <!-- An icon and a word, so that the status does not depend on the colour -->
  <!-- 同时显示图标和文字，不只依赖颜色表示状态 -->
  <span class="inline-flex items-center gap-1.5 whitespace-nowrap">
    <CAIcon :icon="icon ?? DEFAULT_ICONS[tone]" class="text-base!" :class="COLORS[tone]" />
    {{ text }}
  </span>
</template>
