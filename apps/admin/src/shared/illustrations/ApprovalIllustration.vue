<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";
</script>

<template>
  <IllustrationFrame color="green">
    <path d="M70 62v84" class="stroke-(--tint-soft)" stroke-width="2.6" />
    <g v-for="(y, index) in [62, 90, 118, 146]" :key="y">
      <circle cx="70" :cy="y" r="6" :class="index < 2 ? 'fill-(--tint)' : 'fill-(--tint-soft)'" />
      <path v-if="index < 2" :d="`m67.200 ${y} 2.1 2.1 3.7-4`" stroke="#fff" stroke-width="1.6" />
      <rect x="86" :y="y - 6" :width="[56, 44, 60, 48][index]" height="5" rx="2.5" class="fill-(--line)" />
      <rect x="86" :y="y + 3" :width="[84, 72, 64, 76][index]" height="4" rx="2" class="fill-(--line)" />
    </g>
    <g class="card">
      <rect x="184" y="58" width="104" height="80" rx="10" class="fill-panel" />
      <rect x="196" y="70" width="24" height="24" rx="6" class="fill-(--tint-soft)" />
      <path d="M203 76h10v13l-2.5-1.6-2.5 1.6-2.5-1.6-2.5 1.6ZM206 80.5h4" class="stroke-(--tint)" stroke-width="1.6" />
      <rect x="228" y="74" width="46" height="5" rx="2.5" class="fill-(--line)" />
      <rect x="228" y="85" width="30" height="4" rx="2" class="fill-(--line)" />
      <rect x="196" y="108" width="36" height="18" rx="5" class="fill-(--tint)" />
      <rect x="238" y="108" width="36" height="18" rx="5" class="fill-(--line)" />
      <path d="m209 117 3.2 3.2 6-6.4" stroke="#fff" stroke-width="2" />
    </g>
  </IllustrationFrame>
</template>
