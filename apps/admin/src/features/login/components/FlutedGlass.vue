<script setup lang="ts">
import { colord } from "colord";
import { useThemeStore } from "~/stores/theme";
import { startFlutedGlass } from "../flutedGlass";

const themeStore = useThemeStore();
const canvasRef = useTemplateRef("canvas");

// How light the theme colour gets, and how much of its saturation is left, from the background to the brightest light
// 从背景到最亮的光，主题颜色的亮度，以及保留的饱和度比例
const SHADES = {
  light: [[0.24, 96], [0.87, 85], [0.89, 55], [0.88, 43]],
  dark: [[0.69, 28], [0.68, 46], [0.88, 73], [1, 93]],
};

const colors = computed(() => {
  const { h, s } = colord(themeStore.themeSetting.themeColor).toHsl();
  return SHADES[themeStore.isDark ? "dark" : "light"].map(([saturation, l]) => colord({ h, s: s * saturation, l }).toHex());
});

onMounted(() => {
  const picture = startFlutedGlass(canvasRef.value!, () => ({ isDark: themeStore.isDark, colors: colors.value }));
  watch(colors, picture.update);
  onScopeDispose(picture.stop);
});
</script>

<template>
  <!-- Without WebGL a plain glow is left. 不支持 WebGL 时只显示一层光晕 -->
  <div
    aria-hidden="true"
    class="relative overflow-hidden"
    :style="{ background: `radial-gradient(60% 70% at 55% 60%, ${colors[2]}, transparent), ${colors[0]}` }"
  >
    <canvas ref="canvas" class="absolute inset-0 size-full" :style="{ backgroundColor: colors[0] }" />
  </div>
</template>
