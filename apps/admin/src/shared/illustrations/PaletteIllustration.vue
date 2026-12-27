<script setup lang="ts">
import type { PresetPrimaryColor } from "@celeris/theme";
import { generateColorPalettes, presetPrimaryColors } from "@celeris/theme";
import IllustrationFrame from "./IllustrationFrame.vue";

// The real shades, the same ones the page shows
// 使用真实的色阶，与页面中的一致
const palettes = (["celerisBlue", "magenta", "orangered", "green"] satisfies PresetPrimaryColor[])
  .map(name => generateColorPalettes(presetPrimaryColors[name]).slice(0, 8));
</script>

<template>
  <IllustrationFrame color="magenta">
    <g v-for="(shades, row) in palettes" :key="row">
      <rect v-for="(shade, index) in shades" :key="shade" :x="61 + index * 25" :y="54 + row * 27" width="22" height="22" rx="5" :fill="shade" />
    </g>
    <g class="card">
      <rect x="196" y="92" width="96" height="52" rx="10" class="fill-panel" />
      <rect x="206" y="102" width="32" height="32" rx="7" class="fill-(--tint)" />
      <rect x="248" y="109" width="32" height="5" rx="2.5" class="fill-(--line)" />
      <rect x="248" y="121" width="22" height="5" rx="2.5" class="fill-(--line)" />
    </g>
  </IllustrationFrame>
</template>
