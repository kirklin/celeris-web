<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";

const members = [
  { y: 66, isOn: true },
  { y: 92, isOn: true },
  { y: 118, isOn: false },
  { y: 144, isOn: true },
];
</script>

<template>
  <IllustrationFrame color="purple">
    <g v-for="{ y, isOn } in members" :key="y">
      <circle cx="70" :cy="y" r="8" class="fill-(--tint-soft)" />
      <circle cx="70" :cy="y - 2" r="2.6" class="fill-(--tint-line)" />
      <path :d="`M65.500 ${y + 5}a4.500 4 0 0 1 9 0`" class="fill-(--tint-line)" />
      <rect x="86" :y="y - 5" width="44" height="4" rx="2" class="fill-(--line)" />
      <rect x="86" :y="y + 3" width="28" height="3" rx="1.5" class="fill-(--line)" />
      <rect x="148" :y="y - 5" width="20" height="10" rx="5" :class="isOn ? 'fill-(--tint)' : 'fill-(--line)'" />
      <circle :cx="isOn ? 163 : 153" :cy="y" r="3.6" class="fill-panel" />
    </g>
    <g class="card">
      <path d="M236 54c10 8 20 11 32 11v27c0 20-14 32-32 40-18-8-32-20-32-40V65c12 0 22-3 32-11Z" class="fill-panel" />
      <path d="M236 65c7 5 14 7.5 22 8v19c0 14-9 23-22 29-13-6-22-15-22-29V73c8-.5 15-3 22-8Z" class="fill-(--tint)" />
      <path d="m227 93 7 7 12-13" stroke="#fff" stroke-width="4" />
    </g>
  </IllustrationFrame>
</template>
