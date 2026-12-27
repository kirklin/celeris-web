<script setup lang="ts">
import { useThemeStore } from "~/stores/theme";

const themeStore = useThemeStore();
const { locale } = useI18n();
</script>

<template>
  <CANaiveUIProvider :tokens="themeStore.tokens" :is-dark="themeStore.isDark" :locale="locale">
    <RouterView />
  </CANaiveUIProvider>
</template>
