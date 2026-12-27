<script setup lang="ts">
import type { PresetPrimaryColor } from "@celeris/theme";
import { presetPrimaryColors } from "@celeris/theme";

const { color, size = 40 } = defineProps<{
  icon: string;
  // The name of a preset colour. The icon is large enough to be clear on any of them
  // 预设颜色的名称，图标足够大，在任何一种颜色上都清晰可见
  color: PresetPrimaryColor;
  size?: number;
}>();
</script>

<template>
  <span
    class="flex shrink-0 items-center justify-center rounded-[26%] text-white"
    :style="{ width: `${size}px`, height: `${size}px`, backgroundColor: presetPrimaryColors[color] }"
    aria-hidden="true"
  >
    <CAIcon :icon="icon" :style="{ fontSize: `${Math.round(size * 0.55)}px` }" />
  </span>
</template>
