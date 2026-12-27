<script setup lang="ts">
import { RouterTransitionConstants } from "~/shared/constants";
import { useSettingStore } from "~/stores/setting";
import SettingGroup from "./SettingGroup.vue";
import SettingSwitch from "./SettingSwitch.vue";

const { t } = useI18n();
const { transitionSetting } = useSettingStore().projectSetting;

const transitionOptions = computed(() => Object.values(RouterTransitionConstants).map(value => ({
  value,
  label: t(`setting.transitions.${value}`),
})));
</script>

<template>
  <SettingGroup :title="t('setting.transition')">
    <SettingSwitch v-model="transitionSetting.shouldEnable" :label="t('setting.enableTransition')" />
    <template v-if="transitionSetting.shouldEnable">
      <SettingSwitch v-model="transitionSetting.shouldOpenProgress" :label="t('setting.showProgress')" />
      <SettingSwitch v-model="transitionSetting.shouldOpenPageLoading" :label="t('setting.showPageLoading')" />
      <div class="flex h-9 items-center justify-between">
        {{ t("setting.routeTransition") }}
        <NSelect v-model:value="transitionSetting.routerBasicTransition" :options="transitionOptions" size="small" class="w-36!" />
      </div>
    </template>
  </SettingGroup>
</template>
