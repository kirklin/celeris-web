<script setup lang="ts">
import { presetPrimaryColors } from "@celeris/theme";

const { name, size = 32, isGroup } = defineProps<{
  name: string;
  size?: number;
  // A group gets a rounded square, so that it is told apart from a person at a glance
  // 群组使用圆角方形，与个人头像一眼就能区分
  isGroup?: boolean;
}>();

// White letters have a contrast of at least 3 on all of them
// 白色文字在这些颜色上的对比度均不低于 3
const { celerisBlue, magenta, purple, blue } = presetPrimaryColors;
const COLORS = [celerisBlue, magenta, purple, blue];

// The same name always gets the same colour, so whoever it is about is easy to find again
// 相同的名称始终使用相同的颜色，方便再次找到
const color = computed(() => COLORS[[...name].reduce((sum, character) => sum + character.codePointAt(0)!, 0) % COLORS.length]);
</script>

<template>
  <span
    class="flex shrink-0 items-center justify-center text-white select-none"
    :class="isGroup ? 'rounded-[28%]' : 'rounded-full'"
    :style="{ width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size * 0.44)}px`, backgroundColor: color }"
    aria-hidden="true"
  >{{ [...name][0]?.toUpperCase() }}</span>
</template>
