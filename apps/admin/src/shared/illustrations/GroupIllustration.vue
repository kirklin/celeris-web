<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";
</script>

<template>
  <IllustrationFrame color="orangered">
    <circle cx="70" cy="66" r="9" class="fill-(--tint-line)" />
    <rect x="86" y="56" width="78" height="26" rx="8" class="fill-(--line)" />
    <circle cx="250" cy="104" r="9" class="fill-(--tint)" />
    <rect x="146" y="94" width="88" height="26" rx="8" class="fill-(--tint-soft)" />
    <rect x="158" y="105" width="56" height="4" rx="2" class="fill-(--tint-line)" />
    <circle cx="70" cy="142" r="9" class="fill-(--tint-line)" />
    <rect x="86" y="132" width="60" height="26" rx="8" class="fill-(--line)" />
    <g class="card">
      <rect x="190" y="42" width="102" height="40" rx="20" class="fill-panel" />
      <g class="stroke-panel" stroke-width="2.6">
        <circle cx="212" cy="62" r="12" class="fill-(--tint)" />
        <circle cx="230" cy="62" r="12" class="fill-(--tint-line)" />
        <circle cx="248" cy="62" r="12" class="fill-(--tint-soft)" />
      </g>
      <path d="M273 57v10M268 62h10" class="stroke-(--tint)" stroke-width="2.6" />
    </g>
  </IllustrationFrame>
</template>
