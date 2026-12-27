<script setup lang="ts">
import type { MetricUnit } from "@celeris/api/model";
import { useFormatMetric } from "../useFormatMetric";
import GrowthRate from "./GrowthRate.vue";

defineProps<{
  label: string;
  // Not there yet while it is loading
  // 加载过程中尚无数值
  value?: number;
  unit?: MetricUnit;
  currency?: string;
  growth?: number;
  // Something to look at, errors for example
  // 需要关注的数值，例如错误数
  isAlert?: boolean;
}>();

const { formatMetric } = useFormatMetric();
</script>

<template>
  <!-- One number, large enough to read from a distance. 只展示一个数值，字号足够大，远看也清晰 -->
  <PageSection>
    <h2 class="text-sm text-muted-foreground">
      {{ label }}
    </h2>
    <div class="mt-1 flex min-h-9 flex-wrap items-baseline gap-x-2">
      <NSkeleton v-if="value === undefined" width="96px" height="28px" class="self-center" />
      <template v-else>
        <span class="text-[1.75rem] leading-9 font-medium" :class="{ 'text-error': isAlert }">{{ formatMetric(value, unit ?? "count", currency) }}</span>
        <!-- Always on its own line on a phone, so blocks next to each other line up. 手机上始终单独一行，让相邻区块对齐 -->
        <GrowthRate v-if="growth !== undefined" :value="growth" class="max-md:w-full" />
      </template>
    </div>
    <slot />
  </PageSection>
</template>
