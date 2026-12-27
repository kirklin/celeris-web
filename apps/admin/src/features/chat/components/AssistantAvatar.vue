<script setup lang="ts">
const { size = 32, isBusy } = defineProps<{
  size?: number;
  // The eyes look around while the assistant is thinking
  // 助手思考时，眼睛会左右移动
  isBusy?: boolean;
}>();
</script>

<template>
  <svg viewBox="0 0 64 64" :width="size" :height="size" class="shrink-0 rounded-full" aria-hidden="true">
    <rect width="64" height="64" class="fill-primary" />
    <path d="M32 19v-5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" />
    <circle cx="32" cy="12.5" r="3" fill="#fff" />
    <rect x="10.5" y="29" width="5" height="11" rx="2.5" fill="#fff" />
    <rect x="48.5" y="29" width="5" height="11" rx="2.5" fill="#fff" />
    <rect x="14.5" y="19" width="35" height="31" rx="12" fill="#fff" />
    <rect x="19" y="25" width="26" height="17" rx="8.5" fill="#1f2329" />
    <g :class="isBusy ? 'eyes-busy' : 'eyes'">
      <rect x="25" y="30" width="3.6" height="7" rx="1.8" fill="#fff" />
      <rect x="35.4" y="30" width="3.6" height="7" rx="1.8" fill="#fff" />
    </g>
  </svg>
</template>

<style scoped>
.eyes {
  transform-box: fill-box;
  transform-origin: center;
  animation: blink 5s infinite;
}

.eyes-busy {
  animation: look 1.8s ease-in-out infinite;
}

@keyframes blink {
  0%,
  95%,
  100% {
    transform: scaleY(1);
  }

  97.5% {
    transform: scaleY(0.1);
  }
}

@keyframes look {
  0%,
  100% {
    transform: translateX(-3px);
  }

  50% {
    transform: translateX(3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .eyes,
  .eyes-busy {
    animation: none;
  }
}
</style>
