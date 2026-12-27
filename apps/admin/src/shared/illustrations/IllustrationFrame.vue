<script setup lang="ts">
import type { PresetPrimaryColor } from "@celeris/theme";
import { presetPrimaryColors } from "@celeris/theme";

const { color, hasWindow = true } = defineProps<{
  // The name of a preset colour. The theme colour is used without it
  // 预设颜色的名称，不传时使用主题颜色
  color?: PresetPrimaryColor;
  // Whether the picture shows a window with something in it
  // 是否绘制窗口
  hasWindow?: boolean;
}>();
</script>

<template>
  <!-- What all illustrations share: a tinted ground, a window that reaches below the edge, and a card in front of it.
       They contain no words, and their colours follow the theme. -->
  <!-- 所有设计图的共同部分：浅色背景、下方超出边缘的窗口，以及窗口前的卡片。图中没有文字，颜色跟随主题 -->
  <div class="illustration overflow-hidden" :style="{ '--tint': color ? presetPrimaryColors[color] : 'var(--primary)' }" aria-hidden="true">
    <svg viewBox="0 0 320 160" fill="none" stroke-linecap="round" stroke-linejoin="round" preserveAspectRatio="xMidYMid slice" class="size-full">
      <g v-if="hasWindow">
        <rect x="48" y="28" width="224" height="180" rx="10" class="window" />
        <circle v-for="x in [61, 69, 77]" :key="x" :cx="x" cy="40" r="2" class="fill-(--line)" />
      </g>
      <slot />
    </svg>
  </div>
</template>

<style scoped>
.illustration {
  --tint-soft: color-mix(in srgb, var(--tint) 14%, var(--panel));
  --tint-line: color-mix(in srgb, var(--tint) 45%, var(--panel));
  --line: color-mix(in srgb, var(--foreground) 11%, var(--panel));

  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--tint) 20%, var(--panel)),
    color-mix(in srgb, var(--tint) 7%, var(--panel))
  );
}

.window {
  fill: var(--panel);
  filter: drop-shadow(0 2px 6px color-mix(in srgb, var(--tint) 14%, transparent));
}

:slotted(.card) {
  /* Lighter than the window in the dark theme. 深色主题下比窗口更亮 */
  --panel: var(--popover);

  filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--tint) 24%, transparent));
  transition: transform 200ms ease-out;
}

/* The card comes a little closer when the link around the picture is pointed at */
/* 指针悬停在外层链接上时，卡片略微上移 */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  a:hover :slotted(.card) {
    transform: translateY(-4px);
  }
}
</style>
