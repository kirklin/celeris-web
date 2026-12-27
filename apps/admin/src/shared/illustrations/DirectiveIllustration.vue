<script setup lang="ts">
import IllustrationFrame from "./IllustrationFrame.vue";

// Lines of code: where they start, and the width of each word
// 代码行：缩进位置和每个单词的宽度
const lines = [
  { x: 62, words: [20, 44, 16] },
  { x: 74, words: [30, 24] },
  { x: 74, words: [16, 52, 20] },
  { x: 86, words: [36, 20] },
  { x: 74, words: [24] },
  { x: 62, words: [16] },
];

function getWords({ x, words }: typeof lines[number]) {
  return words.map((width, index) => ({ x: x + words.slice(0, index).reduce((sum, word) => sum + word + 6, 0), width }));
}
</script>

<template>
  <IllustrationFrame color="orangered">
    <g v-for="(line, row) in lines" :key="row">
      <rect v-for="(word, index) in getWords(line)" :key="word.x" :x="word.x" :y="56 + row * 16" :width="word.width" height="5" rx="2.5" :class="(row + index) % 3 === 0 ? 'fill-(--tint-line)' : 'fill-(--line)'" />
    </g>
    <g class="card">
      <rect x="180" y="88" width="104" height="44" rx="10" class="fill-(--tint)" />
      <circle cx="248" cy="112" r="10" fill="#fff" fill-opacity="0.3" />
      <circle cx="248" cy="112" r="18" fill="#fff" fill-opacity="0.18" />
      <rect x="194" y="107" width="34" height="6" rx="3" fill="#fff" />
      <path d="M248 111v20l5.200-4.5 3.6 7.8 4-1.8-3.6-7.7 6.8-.5Z" class="fill-foreground stroke-panel" stroke-width="2" />
    </g>
  </IllustrationFrame>
</template>
