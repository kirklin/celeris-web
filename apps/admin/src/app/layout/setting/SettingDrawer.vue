<script setup lang="ts">
import AppearanceSetting from "./AppearanceSetting.vue";
import ColorSetting from "./ColorSetting.vue";
import ConfigSetting from "./ConfigSetting.vue";
import TabSetting from "./TabSetting.vue";
import TransitionSetting from "./TransitionSetting.vue";

const { t } = useI18n();
const isOpen = ref(false);
</script>

<template>
  <CAIconButton :label="t('setting.title')" icon="icon-[ca--settings]" :tooltip-disabled="isOpen" @click="isOpen = true" />
  <NDrawer v-model:show="isOpen" :width="380">
    <NDrawerContent :title="t('setting.title')" closable>
      <div class="flex flex-col gap-6">
        <AppearanceSetting />
        <ColorSetting />
        <NDivider class="my-0!" />
        <TabSetting />
        <TransitionSetting />
      </div>
      <template #footer>
        <ConfigSetting />
      </template>
    </NDrawerContent>
  </NDrawer>
</template>
