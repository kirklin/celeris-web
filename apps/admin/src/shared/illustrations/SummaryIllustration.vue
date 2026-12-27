<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";

const waves = [6, 12, 20, 10, 26, 16, 30, 18, 24, 12, 20, 8, 14, 6];
</script>

<template>
  <IllustrationFrame color="purple">
    <!-- A recording above, the notes made from it in front. 上方是录音，前面是由此生成的纪要 -->
    <rect v-for="(height, index) in waves" :key="index" :x="62 + index * 7.5" :y="78 - height / 2" width="3.6" :height="height" rx="1.8" :class="index < 9 ? 'fill-(--tint)' : 'fill-(--tint-soft)'" />
    <rect v-for="(width, index) in [70, 92, 56, 80]" :key="width" x="62" :y="106 + index * 14" :width="width" height="4" rx="2" class="fill-(--line)" />
    <g class="card">
      <rect x="184" y="50" width="104" height="128" rx="10" class="fill-panel" />
      <path d="M200 60 202.6 66.4 209 69 202.6 71.6 200 78 197.4 71.6 191 69 197.4 66.4Z" class="fill-(--tint)" />
      <rect x="216" y="66" width="50" height="6" rx="3" class="fill-(--tint-line)" />
      <g v-for="(y, index) in [94, 112, 130, 148]" :key="y">
        <rect x="196" :y="y - 5" width="10" height="10" rx="3" :class="index < 2 ? 'fill-(--tint)' : 'fill-(--tint-soft)'" />
        <path v-if="index < 2" :d="`m198.600 ${y} 1.8 1.8 3.2-3.5`" stroke="#fff" stroke-width="1.5" />
        <rect x="214" :y="y - 2" :width="[56, 44, 60, 40][index]" height="4" rx="2" class="fill-(--line)" />
      </g>
    </g>
  </IllustrationFrame>
</template>
