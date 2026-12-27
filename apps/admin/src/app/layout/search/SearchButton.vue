<script setup lang="ts">
import { useSearchDialog } from "./useSearchDialog";

defineProps<{
  isCompact?: boolean;
}>();

const { t } = useI18n();
const { open, shortcut } = useSearchDialog();
</script>

<template>
  <CAIconButton v-if="isCompact" :label="t('search.title')" icon="icon-[tabler--search]" placement="right" class="mx-1" @click="open" />
  <button v-else type="button" class="flex h-8 w-full items-center gap-2 rounded-lg bg-hover px-3 text-muted-foreground transition-colors hover:text-foreground" @click="open">
    <CAIcon icon="icon-[tabler--search]" class="text-base!" />
    <span class="flex-1 text-left">{{ t("search.title") }}</span>
    <kbd class="font-sans text-xs">{{ shortcut }}</kbd>
  </button>
</template>
