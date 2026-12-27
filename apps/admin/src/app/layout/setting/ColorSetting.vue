<script setup lang="ts">
import { FRAME_TONES, presetPrimaryColors } from "@celeris/theme";
import { useThemeStore } from "~/stores/theme";
import ColorSwatch from "./ColorSwatch.vue";
import SettingGroup from "./SettingGroup.vue";
import SettingSwitch from "./SettingSwitch.vue";

const { t } = useI18n();
const themeStore = useThemeStore();
const { themeSetting } = storeToRefs(themeStore);

const isCustomColor = computed(() => !Object.values<string>(presetPrimaryColors).includes(themeSetting.value.themeColor));
</script>

<template>
  <SettingGroup :title="t('setting.themeColor')">
    <div class="flex flex-wrap gap-2" role="radiogroup" :aria-label="t('setting.themeColor')">
      <ColorSwatch
        v-for="(color, name) in presetPrimaryColors"
        :key="name"
        v-model="themeSetting.themeColor"
        name="theme-color"
        :value="color"
        :color="color"
        :label="t(`setting.colors.${name}`)"
      />
      <!-- Any other colour. 其他任意颜色 -->
      <NColorPicker v-model:value="themeSetting.themeColor" :show-alpha="false" :modes="['hex']">
        <template #trigger="{ onClick, ref: setTriggerRef }">
          <button
            :ref="setTriggerRef"
            type="button"
            :title="t('setting.customColor')"
            :aria-label="t('setting.customColor')"
            class="flex size-7 items-center justify-center rounded-full border-2"
            :class="isCustomColor ? 'border-primary' : 'border-transparent'"
            @click="onClick"
          >
            <span
              class="flex size-5 items-center justify-center rounded-full border border-foreground/10"
              :style="{ backgroundColor: isCustomColor ? themeSetting.themeColor : undefined }"
            >
              <CAIcon v-if="!isCustomColor" icon="icon-[tabler--plus]" class="text-xs! text-muted-foreground" />
            </span>
          </button>
        </template>
      </NColorPicker>
    </div>
  </SettingGroup>

  <SettingGroup :title="t('setting.frameTone')">
    <div class="flex gap-2" role="radiogroup" :aria-label="t('setting.frameTone')">
      <ColorSwatch
        v-for="(tone, name) in FRAME_TONES"
        :key="name"
        v-model="themeSetting.frameTone"
        name="frame-tone"
        :value="name"
        :color="themeStore.isDark ? tone.dark : tone.light"
        :label="t(`setting.tones.${name}`)"
      />
    </div>
  </SettingGroup>

  <div>
    <SettingSwitch v-model="themeSetting.shouldEnableGrayMode" :label="t('setting.grayMode')" />
    <SettingSwitch v-model="themeSetting.shouldEnableColorWeak" :label="t('setting.colorWeak')" />
  </div>
</template>
