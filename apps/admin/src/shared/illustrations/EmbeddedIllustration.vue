<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";
</script>

<template>
  <IllustrationFrame>
    <rect v-for="(width, index) in [30, 24, 34, 26, 30]" :key="index" x="60" :y="58 + index * 18" :width="width" height="5" rx="2.5" :class="index === 2 ? 'fill-(--tint-line)' : 'fill-(--line)'" />
    <g class="card">
      <rect x="112" y="52" width="180" height="140" rx="10" class="fill-panel" />
      <path d="M112 62a10 10 0 0 1 10-10h160a10 10 0 0 1 10 10v10H112Z" class="fill-(--tint-soft)" />
      <rect x="122" y="58" width="96" height="8" rx="4" class="fill-panel" />
      <g class="stroke-(--tint)" stroke-width="3">
        <circle cx="202" cy="114" r="24" />
        <path d="M178 114h48M202 90c14 14 14 34 0 48M202 90c-14 14-14 34 0 48" />
      </g>
    </g>
  </IllustrationFrame>
</template>
