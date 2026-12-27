<script setup lang="ts">
import AssistantAvatar from "./AssistantAvatar.vue";

const { t } = useI18n();
</script>

<template>
  <!-- Counted from the top, so it stays where it is when the input box grows. 位置从顶部计算，输入框变高时不会移动 -->
  <div class="flex flex-col items-center overflow-hidden px-4 pt-[14vh] text-center">
    <AssistantAvatar :size="76" />
    <h1 class="mt-5 text-2xl font-medium">
      {{ t("chat.greeting") }}
    </h1>
  </div>
</template>
