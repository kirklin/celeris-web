<script setup lang="ts">
import { recommendations } from "../recommendations";
import { useAvailable } from "../useAvailable";

const { t } = useI18n();
const available = useAvailable(recommendations);
</script>

<template>
  <ul v-if="available.length" class="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
    <li v-for="{ id, illustration, to } in available" :key="id" class="min-w-0">
      <IllustratedCard :to="to" :title="t(`workplace.recommendations.${id}.title`)" :description="t(`workplace.recommendations.${id}.description`)" :illustration="illustration" />
    </li>
  </ul>
</template>
