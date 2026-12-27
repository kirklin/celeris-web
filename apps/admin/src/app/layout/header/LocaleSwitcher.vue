<script setup lang="ts">
import { getLanguageName } from "@celeris/core/i18n";

const { t, locale, availableLocales } = useI18n();

const isMenuOpen = ref(false);
const options = availableLocales.map(key => ({ key, label: getLanguageName(key) }));

function handleSelect(key: string) {
  locale.value = key;
}
</script>

<template>
  <NDropdown v-model:show="isMenuOpen" :options="options" trigger="click" :value="locale" @select="handleSelect">
    <CAIconButton :label="t('layout.switchLanguage')" icon="icon-[tabler--language]" :tooltip-disabled="isMenuOpen" />
  </NDropdown>
</template>
