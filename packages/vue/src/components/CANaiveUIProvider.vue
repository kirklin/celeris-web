<script setup lang="ts">
import type { NaiveConfigOptions } from "../naive/useNaiveConfig";
import { NConfigProvider, NDialogProvider, NLoadingBarProvider, NMessageProvider, NNotificationProvider } from "naive-ui";
import { toRefs } from "vue";
import { useNaiveConfig } from "../naive/useNaiveConfig";

const props = defineProps<NaiveConfigOptions>();
const { tokens, isDark, locale } = toRefs(props);
const config = useNaiveConfig({ tokens, isDark, locale });
</script>

<template>
  <NConfigProvider v-bind="config" abstract>
    <NLoadingBarProvider>
      <NDialogProvider>
        <NNotificationProvider>
          <NMessageProvider>
            <slot />
          </NMessageProvider>
        </NNotificationProvider>
      </NDialogProvider>
    </NLoadingBarProvider>
  </NConfigProvider>
</template>
