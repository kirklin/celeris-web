<script setup lang="ts">
import ExamplePage from "../components/ExamplePage.vue";
import { iconNames } from "../iconNames";

const { t } = useI18n();
const { copy } = useCopy();

const keyword = ref("");
const results = computed(() => iconNames.filter(name => name.includes(keyword.value.trim().toLowerCase())));
</script>

<template>
  <ExamplePage>
    <PageSection :description="t('examples.icon.hint')">
      <template #extra>
        <NInput v-model:value="keyword" :placeholder="t('examples.icon.search')" clearable size="small" class="md:max-w-56">
          <template #prefix>
            <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
          </template>
        </NInput>
      </template>
      <ul v-if="results.length" class="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-1">
        <li v-for="name in results" :key="name">
          <button type="button" class="flex w-full flex-col items-center gap-2.5 rounded-lg px-1 py-4 transition-colors hover:bg-hover" @click="copy(`icon-[ca--${name}]`)">
            <CAIcon :icon="`icon-[ca--${name}]`" class="text-2xl!" />
            <span class="w-full truncate text-center text-xs text-muted-foreground">{{ name }}</span>
          </button>
        </li>
      </ul>
      <NEmpty v-else :description="t('common.noResults')" class="py-12" />
    </PageSection>
  </ExamplePage>
</template>
