<script setup lang="ts">
import { logger } from "@celeris/utils";
import { useAppSetting, useNaiveUIConfigProvider } from "~/composables";
import { subscribeStore } from "~/store/subscribe";

/**
 * Subscribe to the store.
 * 订阅 store。
 */
subscribeStore();
logger.info("I'm ready!  ⸜(๑'ᵕ'๑)⸝⋆*");
const { configProviderProps } = useNaiveUIConfigProvider();
const { getLocale } = useAppSetting();
watchEffect(() => {
  document.documentElement.lang = getLocale.value;
});
</script>

<template>
  <NConfigProvider v-bind="configProviderProps" class="w-full h-full">
    <CAAppNaiveUIProvider>
      <RouterView />
    </CAAppNaiveUIProvider>
  </NConfigProvider>
</template>
