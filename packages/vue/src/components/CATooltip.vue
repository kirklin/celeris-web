<script setup lang="ts">
import type { PopoverPlacement } from "naive-ui";
import { NTooltip } from "naive-ui";

withDefaults(defineProps<{
  /**
   * The text content of the tooltip, nothing is shown without it
   * Tooltip 显示的文本信息，为空时不显示
   */
  text?: string;

  /**
   * The placement of the tooltip
   * Tooltip 显示的位置
   */
  placement?: PopoverPlacement;

  /**
   * Whether to hold the tooltip back, while a dropdown is open for example
   * 是否暂时不显示 Tooltip，例如下拉菜单展开时
   */
  disabled?: boolean;
}>(), {
  text: undefined,
  placement: "bottom",
  disabled: false,
});
</script>

<template>
  <NTooltip :placement="placement" :disabled="disabled || !text" :delay="300">
    <template #trigger>
      <slot />
    </template>
    {{ text }}
  </NTooltip>
</template>
