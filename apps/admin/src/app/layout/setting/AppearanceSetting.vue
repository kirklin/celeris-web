<script setup lang="ts">
import { createThemeTokens } from "@celeris/theme";
import { useThemeStore } from "~/stores/theme";
import SettingGroup from "./SettingGroup.vue";
import ThemePreview from "./ThemePreview.vue";

type Appearance = "light" | "dark" | "system";

const { t } = useI18n();
const themeStore = useThemeStore();
const isSystemDark = usePreferredDark();

const appearance = computed<Appearance>({
  get() {
    const { shouldFollowSystemTheme, shouldEnableDarkMode } = themeStore.themeSetting;
    return shouldFollowSystemTheme ? "system" : shouldEnableDarkMode ? "dark" : "light";
  },
  set(value) {
    Object.assign(themeStore.themeSetting, {
      shouldFollowSystemTheme: value === "system",
      // Remembered, so that nothing changes at the moment the system is no longer followed
      // 记录当前状态，停止跟随系统时界面不会突然变化
      shouldEnableDarkMode: value === "system" ? isSystemDark.value : value === "dark",
    });
  },
});

// The small pictures show the colours that are really used
// 预览图使用实际的配色
const options = computed(() => {
  const { themeColor, frameTone } = themeStore.themeSetting;
  const light = createThemeTokens({ isDark: false, themeColor, frameTone });
  const dark = createThemeTokens({ isDark: true, themeColor, frameTone });
  return [
    { value: "light" as const, label: t("setting.light"), previews: [light] },
    { value: "dark" as const, label: t("setting.dark"), previews: [dark] },
    { value: "system" as const, label: t("setting.system"), previews: [light, dark] },
  ];
});
</script>

<template>
  <SettingGroup :title="t('setting.appearance')">
    <div class="grid grid-cols-3 gap-3" role="radiogroup" :aria-label="t('setting.appearance')">
      <label
        v-for="{ value, label, previews } in options"
        :key="value"
        class="cursor-pointer overflow-hidden rounded-lg border transition-colors has-focus-visible:outline-2 has-focus-visible:outline-primary"
        :class="appearance === value ? 'border-primary' : 'border-border hover:border-input'"
      >
        <input v-model="appearance" type="radio" name="appearance" :value="value" class="sr-only">
        <span class="flex h-16">
          <ThemePreview v-for="(tokens, index) in previews" :key="index" :tokens="tokens" class="min-w-0 flex-1" />
        </span>
        <span class="block py-1.5 text-center text-sm" :class="{ 'bg-primary-soft text-link': appearance === value }">{{ label }}</span>
      </label>
    </div>
  </SettingGroup>
</template>
