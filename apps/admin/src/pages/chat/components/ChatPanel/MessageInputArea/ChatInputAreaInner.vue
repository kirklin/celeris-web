<script setup lang="ts">
const message = defineModel<string>();

const { t } = useI18n();
</script>

<template>
  <NInput v-model:value="message" type="textarea" :placeholder="t('page.chat.inputPlaceholder')" round show-count :resizable="false" class="h-full bg-[--action-color]" />
</template>

<style scoped>

</style>
