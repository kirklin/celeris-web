<script setup lang="ts">
import { TabStyleConstants } from "@celeris/core/tabs";
import { useSettingStore } from "~/stores/setting";
import PreviewOption from "./PreviewOption.vue";
import SettingGroup from "./SettingGroup.vue";
import TabPreview from "./TabPreview.vue";

const { t } = useI18n();
const { projectSetting } = useSettingStore();
</script>

<template>
  <SettingGroup :title="t('setting.tabStyle')">
    <div class="grid grid-cols-2 gap-3" role="radiogroup" :aria-label="t('setting.tabStyle')">
      <PreviewOption v-for="style in TabStyleConstants" :key="style" v-model="projectSetting.tabStyle" name="tab-style" :value="style" :label="t(`setting.tabStyles.${style}`)">
        <TabPreview :tab-style="style" />
      </PreviewOption>
    </div>
  </SettingGroup>
</template>
