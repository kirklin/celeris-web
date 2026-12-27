<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";

const TILE = 28;
// A path for each tile, drawn around its centre
// 每个格子的图形路径，以格子中心为原点
const glyphs = [
  "M-5-5h10v10h-10zM-5-1h10",
  "M0-6a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM0-3v3l2 2",
  "M-6-4H6v8H-6zM-6-4l6 5 6-5",
  "M0-6 1.8-1.8 6 0 1.8 1.8 0 6-1.8 1.8-6 0-1.8-1.8Z",
  "M-5 5V0M0 5V-5M5 5v-7",
  "M-6 0 0-6l6 6M-4-1v7h8v-7",
  "M-2-6a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM1 1l5 5",
  "M-3-5-7 0l4 5M3-5l4 5-4 5",
  "M-6 0a6 4 0 1 1 3 3.5l-3 1.5Z",
  "M-6 0h12M0-6v12",
  "M-5-2a5 5 0 0 1 10 0v4l1.500 2h-13L-5 2Z",
  "M-5 1 -1 5 6-4",
  "M-6-3h4l1.500-2H6v10H-6Z",
  "M-5-5h7l3 3v7H-5zM-2 1h4",
  "M0-6v8M-3-1l3 3 3-3M-6 5H6",
];
</script>

<template>
  <IllustrationFrame color="orangered">
    <g v-for="(glyph, index) in glyphs" :key="glyph" :transform="`translate(${84 + (index % 5) * 38} ${68 + Math.floor(index / 5) * 36})`">
      <rect :x="-TILE / 2" :y="-TILE / 2" :width="TILE" :height="TILE" rx="7" class="fill-(--tint-soft)" />
      <path :d="glyph" class="stroke-(--tint-line)" stroke-width="1.6" />
    </g>
    <g class="card">
      <rect x="208" y="78" width="60" height="60" rx="14" class="fill-panel" />
      <rect x="215" y="85" width="46" height="46" rx="10" class="fill-(--tint)" />
      <path d="M238 95.5 241.7 104.3 250.5 108 241.7 111.7 238 120.5 234.3 111.7 225.5 108 234.3 104.3Z" stroke="#fff" stroke-width="2.6" />
    </g>
  </IllustrationFrame>
</template>
