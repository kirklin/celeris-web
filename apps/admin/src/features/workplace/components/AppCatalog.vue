<script setup lang="ts">
import type { AppCategory } from "../apps";
import { APP_CATEGORIES, workplaceApps } from "../apps";
import { useAvailable } from "../useAvailable";
import { useFavoriteApps } from "../useFavoriteApps";

const { t } = useI18n();
const { isFavorite, toggleFavorite } = useFavoriteApps();
const availableApps = useAvailable(workplaceApps);

const keyword = ref("");
const category = ref<AppCategory | "all">("all");
const categories = ["all", ...APP_CATEGORIES] as const;

const apps = computed(() => availableApps.value
  .map(app => ({ ...app, name: t(`workplace.apps.${app.id}.name`), description: t(`workplace.apps.${app.id}.description`) }))
  .filter(app => (category.value === "all" || app.category === category.value)
    && `${app.name} ${app.description}`.toLowerCase().includes(keyword.value.trim().toLowerCase())));
</script>

<template>
  <PageSection>
    <NTabs v-model:value="category" type="line" class="-mt-2 mb-4">
      <NTab v-for="name in categories" :key="name" :name="name">
        {{ name === "all" ? t("workplace.allApps") : t(`workplace.categories.${name}`) }}
      </NTab>
      <template #suffix>
        <NInput v-model:value="keyword" :placeholder="t('workplace.searchApp')" clearable size="small" class="w-44! max-md:hidden">
          <template #prefix>
            <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
          </template>
        </NInput>
      </template>
    </NTabs>

    <ul class="grid grid-cols-1 gap-x-2 gap-y-1 sm:grid-cols-2 2xl:grid-cols-3">
      <li v-for="{ id, icon, color, to, name, description } in apps" :key="id" class="group relative">
        <RouterLink :to="to" class="flex items-center gap-3 rounded-lg p-2.5 pr-11 transition-colors hover:bg-hover">
          <AppTile :icon="icon" :color="color" />
          <span class="min-w-0 flex-1">
            <span class="block truncate">{{ name }}</span>
            <span class="block truncate text-sm text-muted-foreground">{{ description }}</span>
          </span>
        </RouterLink>
        <!-- Next to the link, a button can't be inside of one. 与链接并列，按钮不能放在链接内部 -->
        <span
          class="absolute top-1/2 right-2 flex -translate-y-1/2 transition-opacity"
          :class="{ 'group-focus-within:opacity-100 md:opacity-0 md:group-hover:opacity-100': !isFavorite(id) }"
        >
          <CAIconButton
            :label="t(isFavorite(id) ? 'workplace.removeFavorite' : 'workplace.addFavorite')"
            :icon="isFavorite(id) ? 'icon-[ca--star-filled]' : 'icon-[ca--star]'"
            :aria-pressed="isFavorite(id)"
            :class="{ 'text-warning!': isFavorite(id) }"
            @click="toggleFavorite(id)"
          />
        </span>
      </li>
    </ul>
    <NEmpty v-if="!apps.length" :description="t('common.noResults')" class="py-12" />
  </PageSection>
</template>
