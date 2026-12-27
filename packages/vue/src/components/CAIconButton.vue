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
  <!-- A real element around it, so that the button can also open a dropdown. 最外层是真实元素，这样按钮也可以作为下拉菜单的触发元素 -->
  <span class="inline-flex shrink-0">
    <CATooltip :text="label" :placement="placement" :disabled="tooltipDisabled">
      <button
        type="button"
        :aria-label="label"
        class="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
        v-bind="$attrs"
      >
        <CAIcon :icon="icon" />
      </button>
    </CATooltip>
  </span>
</template>
