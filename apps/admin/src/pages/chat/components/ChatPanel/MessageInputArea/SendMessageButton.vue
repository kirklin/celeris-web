<script setup lang="ts">
import ActionIcon from "~/component/ActionIcon/src/ActionIcon.vue";

const { t } = useI18n();
</script>

<template>
  <div class="flex items-center">
    <NSpace>
      <ActionIcon :tooltip-text="t('common.clear')" icon="i-tabler-x" />
      <ActionIcon :tooltip-text="t('common.send')" icon="i-tabler-send" />
    </NSpace>
  </div>
</template>

<style scoped>

</style>
