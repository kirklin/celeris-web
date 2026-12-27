<script lang="ts" setup>
import type { PopoverPlacement } from "naive-ui";
import { isEmpty } from "@celeris/utils";
import { computed } from "vue";

interface ToolTipperProps {
  // Tooltip 显示的文本信息
  // The text content of the tooltip
  tooltipText?: string;

  // Tooltip 显示的位置
  // The placement of the tooltip
  placement?: PopoverPlacement;

  // Tooltip 的额外样式类，用于自定义样式
  // The class name to apply to the content element for custom styling
  contentClass?: string;

  // 是否暂时不显示 Tooltip，例如下拉菜单展开时
  // Whether to hold the tooltip back, while a dropdown is open for example
  disabled?: boolean;
}

const props = withDefaults(defineProps<ToolTipperProps>(), {
  tooltipText: undefined,
  placement: "bottom",
  contentClass: "",
  disabled: false,
});
const { tooltipText, placement, contentClass } = toRefs(props);
const shouldShowTooltip = computed(() => !isEmpty(tooltipText.value));
</script>

<template>
  <div v-if="shouldShowTooltip">
    <NTooltip :placement="placement" :disabled="disabled" trigger="hover">
      <template #trigger>
        <div class="flex-center h-full rounded-lg cursor-pointer" :class="contentClass">
          <slot />
        </div>
      </template>
      {{ tooltipText }}
    </NTooltip>
  </div>
  <div v-else class="flex-center rounded-lg cursor-pointer" :class="contentClass">
    <slot />
  </div>
</template>

<style scoped></style>
