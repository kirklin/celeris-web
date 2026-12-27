<template>
  <!-- Only lines, so that an empty page stays quiet. 只使用线条，让空页面保持安静 -->
  <svg viewBox="0 0 200 128" width="200" height="128" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="empty stroke-(--ink)" aria-hidden="true">
    <rect x="20" y="14" width="124" height="96" rx="8" class="fill-(--ground)" />
    <path d="M20 30h124M29 22h.1M35 22h.1M41 22h.1M40 52v44" />
    <circle v-for="y in [48, 72, 96]" :key="y" cx="40" :cy="y" r="4" class="fill-panel" />
    <path d="M54 46h34M54 52h22M54 70h28M54 76h18M54 94h34" />
    <rect x="96" y="44" width="84" height="54" rx="8" class="fill-panel" />
    <circle cx="112" cy="60" r="7" class="fill-(--ground)" />
    <path d="m109 60 2.2 2.2 4-4.4M126 57h38M126 63h24M96 78h84M108 88h20M168 88h.1M162 88h.1" />
    <path d="M160 20h10l-4 8h8l-14 16 4-12h-8Z" class="fill-panel" />
  </svg>
</template>

<style scoped>
.empty {
  --ink: color-mix(in srgb, var(--primary) 42%, var(--panel));
  --ground: color-mix(in srgb, var(--primary) 7%, var(--panel));
}
</style>
