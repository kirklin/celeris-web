<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";
</script>

<template>
  <IllustrationFrame color="green">
    <circle cx="136" cy="80" r="26" class="fill-(--tint-soft)" />
    <circle cx="136" cy="80" r="17" class="fill-(--tint)" />
    <path d="m128 80 6 6 11-12" stroke="#fff" stroke-width="3.6" />
    <rect x="106" y="116" width="60" height="6" rx="3" class="fill-(--line)" />
    <rect x="94" y="129" width="84" height="4" rx="2" class="fill-(--line)" />
    <rect x="116" y="143" width="40" height="14" rx="4" class="fill-(--tint)" />
    <g class="card">
      <rect x="196" y="58" width="96" height="40" rx="10" class="fill-panel" />
      <circle cx="214" cy="78" r="9" class="fill-error" />
      <path d="M214 73.5v5M214 82.3v.1" stroke="#fff" stroke-width="2.4" />
      <rect x="231" y="70" width="46" height="5" rx="2.5" class="fill-(--line)" />
      <rect x="231" y="81" width="30" height="5" rx="2.5" class="fill-(--line)" />
    </g>
  </IllustrationFrame>
</template>
