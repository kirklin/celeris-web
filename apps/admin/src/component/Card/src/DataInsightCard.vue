<script setup lang="ts">
import { isNil } from "@celeris/utils";
import { useAppSetting } from "~/composables";

const props = withDefaults(
  defineProps<{
    title: string;
    chartType?: string;
    chartHeight?: number;
    currency?: string;
    hoverable?: boolean;
    dataCount?: number;
  }>(),
  { chartHeight: 80, hoverable: true },
);
const { title, chartHeight, currency, dataCount } = toRefs(props);
const chart = ref();

const { getLocale } = useAppSetting();

const valueString = computed(() => {
  if (isNil(dataCount?.value)) {
    return "";
  }
  const options: Intl.NumberFormatOptions = currency?.value ? { style: "currency", currency: currency.value } : {};
  return new Intl.NumberFormat(getLocale.value, options).format(dataCount.value);
});
</script>

<template>
  <NCard content-style="padding:0" :hoverable="hoverable" class="container-type inline-size">
    <div class="card-wrap flex flex-col justify-between h-full">
      <div class="header flex w-full py-$n-padding-top px-$n-padding-left">
        <div class="icon">
          <slot name="icon" />
        </div>
        <div class="info ml-4">
          <NStatistic :label="title" tabular-nums>
            <div v-if="$slots.default" class="value">
              <slot />
            </div>
            <div v-else>
              {{ valueString }}
            </div>
          </NStatistic>
        </div>
        <div class="ml-auto">
          <slot name="meta" />
        </div>
      </div>
      <div
        ref="chart"
        class="chart-wrapper overflow-hidden"
        :style="{ height: `${chartHeight}px` }"
      >
        <slot name="chart" />
      </div>
    </div>
  </NCard>
</template>

<style scoped>
</style>
