<script setup lang="ts">
defineProps<{
  value: number;
}>();

const { t } = useI18n();
</script>

<template>
  <!-- An arrow as well as a colour, for those who cannot tell the colours apart -->
  <!-- 除颜色外还显示箭头，方便无法区分颜色的用户 -->
  <span class="inline-flex items-center text-sm tabular-nums" :class="value < 0 ? 'text-error' : 'text-success'" :title="t('dashboard.comparedToPrevious')">
    <CAIcon :icon="value < 0 ? 'icon-[tabler--arrow-down-right]' : 'icon-[tabler--arrow-up-right]'" class="text-base!" />
    {{ Math.abs(value) }}%
  </span>
</template>
