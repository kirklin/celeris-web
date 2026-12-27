<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";
</script>

<template>
  <IllustrationFrame color="purple">
    <rect x="62" y="56" width="72" height="44" rx="6" class="fill-(--tint-soft)" />
    <rect v-for="(width, index) in [84, 60, 76]" :key="index" x="146" :y="58 + index * 16" :width="width" height="5" rx="2.5" class="fill-(--line)" />
    <rect v-for="(width, index) in [150, 190, 120]" :key="width" x="62" :y="114 + index * 16" :width="width" height="5" rx="2.5" class="fill-(--line)" />
    <g class="card">
      <rect x="196" y="72" width="72" height="72" rx="16" class="fill-(--tint)" />
      <path d="M226 94h-6a5 5 0 0 0-5 5v24a5 5 0 0 0 5 5h24a5 5 0 0 0 5-5v-6M236 91h16v16M252 91l-22 22" stroke="#fff" stroke-width="4" />
    </g>
  </IllustrationFrame>
</template>
