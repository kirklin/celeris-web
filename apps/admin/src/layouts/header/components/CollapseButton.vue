<script setup lang="ts">
import { ActionIcon } from "~/component/ActionIcon";
import { useMenuSetting, useResponsiveLayout } from "~/composables";

const { t } = useI18n();

const { toggleCollapsed, getCollapsed } = useMenuSetting();
const { isMobile, isMobileMenuOpen } = useResponsiveLayout();

function toggleMenu() {
  if (isMobile.value) {
    isMobileMenuOpen.value = true;
  } else {
    toggleCollapsed();
  }
}
</script>

<template>
  <ActionIcon :tooltip-text="t('layouts.header.toggleCollapsed')" :icon="getCollapsed || isMobile ? 'lucide:panel-right-close' : 'lucide:panel-left-close'" @click="toggleMenu()" />
</template>
