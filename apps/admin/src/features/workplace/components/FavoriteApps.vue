<script setup lang="ts">
import { useFavoriteApps } from "../useFavoriteApps";

const { t } = useI18n();
const { favorites } = useFavoriteApps();
</script>

<template>
  <PageSection :title="t('workplace.favorites')">
    <ul v-if="favorites.length" class="-mx-2 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-1">
      <li v-for="{ id, icon, color, to } in favorites" :key="id">
        <RouterLink :to="to" class="flex flex-col items-center gap-2 rounded-lg px-1 py-3 text-center transition-colors hover:bg-hover">
          <AppTile :icon="icon" :color="color" :size="44" />
          <span class="w-full truncate text-sm">{{ t(`workplace.apps.${id}.name`) }}</span>
        </RouterLink>
      </li>
    </ul>
    <p v-else class="text-muted-foreground">
      {{ t("workplace.noFavorites") }}
    </p>
  </PageSection>
</template>
