<script setup lang="ts">
import ActionIcon from "~/component/ActionIcon/src/ActionIcon.vue";

const { t } = useI18n();
</script>

<template>
  <div class="flex items-center">
    <NSpace>
      <ActionIcon :tooltip-text="t('page.chat.model')" icon="i-tabler-brain" />
    </NSpace>
    <div class="flex-1" />
    <NSpace>
      <ActionIcon :tooltip-text="t('common.maximize')" icon="i-tabler-maximize" />
    </NSpace>
  </div>
</template>

<style scoped>

</style>
