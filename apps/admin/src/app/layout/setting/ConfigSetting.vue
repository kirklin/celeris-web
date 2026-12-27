<script setup lang="ts">
import { useThemeStore } from "~/stores/theme";

const { t } = useI18n();
const message = useMessage();
const themeStore = useThemeStore();
const { copy } = useCopy();

// The copied text can be pasted into `stores/defaultSetting.ts`
// 复制的内容可以直接粘贴到 `stores/defaultSetting.ts` 中
function copyConfig() {
  void copy(JSON.stringify(themeStore.themeSetting, null, 2));
}

function resetConfig() {
  themeStore.resetThemeSetting();
  message.success(t("setting.resetSuccess"));
}
</script>

<template>
  <div class="flex w-full justify-end gap-3">
    <NButton @click="resetConfig">
      {{ t("setting.reset") }}
    </NButton>
    <NButton type="primary" @click="copyConfig">
      {{ t("setting.copy") }}
    </NButton>
  </div>
</template>
