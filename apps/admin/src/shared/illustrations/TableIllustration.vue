<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";

const rows = [
  { y: 80, name: 40, text: 60 },
  { y: 96, name: 32, text: 48 },
  { y: 112, name: 44, text: 64 },
  { y: 128, name: 36, text: 52 },
  { y: 144, name: 40, text: 60 },
];
</script>

<template>
  <IllustrationFrame>
    <rect x="60" y="52" width="200" height="16" rx="4" class="fill-(--tint-soft)" />
    <rect v-for="[x, width] in [[68, 24], [128, 32], [224, 24]]" :key="x" :x="x" y="58" :width="width" height="4" rx="2" class="fill-(--tint-line)" />
    <g v-for="({ y, name, text }, index) in rows" :key="y" class="fill-(--line)">
      <rect x="68" :y="y" :width="name" height="4" rx="2" />
      <rect x="128" :y="y" :width="text" height="4" rx="2" />
      <rect x="224" :y="y - 2" width="24" height="8" rx="4" :class="{ 'fill-(--tint-soft)': index !== 1 }" />
    </g>
    <g class="card">
      <rect x="168" y="106" width="128" height="34" rx="8" class="fill-panel" />
      <path d="m183 119-4 4 4 4M281 119l4 4-4 4" class="stroke-subtle-foreground" stroke-width="1.6" />
      <rect v-for="(x, index) in [194, 216, 238, 260]" :key="x" :x="x" y="115" width="16" height="16" rx="4" :class="index === 1 ? 'fill-(--tint)' : 'fill-(--line)'" />
    </g>
  </IllustrationFrame>
</template>
