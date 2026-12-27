<script setup lang="ts">
import type { PopoverPlacement } from "naive-ui";
import CAIcon from "./CAIcon.vue";
import CATooltip from "./CATooltip.vue";

defineOptions({ inheritAttrs: false });

withDefaults(defineProps<{
  /**
   * What the button does, shown as the tooltip and read by screen readers
   * 按钮的作用，作为提示文字显示，并供屏幕阅读器朗读
   */
  label: string;
  icon: string;
  placement?: PopoverPlacement;
  /**
   * Whether to hold the tooltip back, while a dropdown is open for example
   * 是否暂时不显示提示文字，例如下拉菜单展开时
   */
  tooltipDisabled?: boolean;
}>(), {
  placement: "bottom",
  tooltipDisabled: false,
});
</script>

<template>
  <CATooltip :text="label" :placement="placement" :disabled="tooltipDisabled">
    <button
      type="button"
      :aria-label="label"
      class="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
      v-bind="$attrs"
    >
      <CAIcon :icon="icon" />
    </button>
  </CATooltip>
</template>
