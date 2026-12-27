<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";
</script>

<template>
  <IllustrationFrame>
    <g v-for="x in [60, 128, 196]" :key="x">
      <rect :x="x" y="52" width="64" height="30" rx="6" class="fill-(--tint-soft)" />
      <rect :x="x + 8" y="59" width="22" height="3" rx="1.5" class="fill-(--tint-line)" />
      <rect :x="x + 8" y="68" width="34" height="6" rx="3" class="fill-(--tint)" />
    </g>
    <path d="M60 104h200M60 122h200M60 140h200" class="stroke-(--line)" />
    <path d="M62 138c14 0 16-16 32-16s18 8 32 4 16-20 32-20 18 8 30 6" class="stroke-(--tint)" stroke-width="2.6" />
    <g class="card">
      <rect x="204" y="76" width="76" height="68" rx="12" class="fill-panel" />
      <circle cx="242" cy="110" r="19" class="stroke-(--tint-soft)" stroke-width="9" />
      <path d="M242 91a19 19 0 1 1-18.3 24.2" class="stroke-(--tint)" stroke-width="9" stroke-linecap="butt" />
    </g>
  </IllustrationFrame>
</template>
