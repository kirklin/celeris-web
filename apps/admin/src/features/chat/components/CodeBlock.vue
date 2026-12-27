<script setup lang="ts">
defineProps<{
  language: string;
  code: string;
}>();

const { t } = useI18n();
const { copy } = useCopy();
</script>

<template>
  <div class="overflow-hidden rounded-lg bg-sunken">
    <div class="flex h-9 items-center justify-between pr-1 pl-3 text-xs text-muted-foreground">
      <span>{{ language }}</span>
      <CAIconButton :label="t('common.copy')" icon="icon-[ca--copy]" placement="left" class="size-7!" @click="copy(code)" />
    </div>
    <pre class="overflow-x-auto px-3 pb-3 font-mono text-sm leading-6"><code>{{ code }}</code></pre>
  </div>
</template>
