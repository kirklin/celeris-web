<script setup lang="ts">
import { generateColorPalettes, getContrastingColor, presetPrimaryColors } from "@celeris/theme";
import ExamplePage from "../components/ExamplePage.vue";

const { t } = useI18n();
const { copy } = useCopy();

const palettes = Object.entries(presetPrimaryColors).map(([name, color]) => ({ name, colors: generateColorPalettes(color) }));
</script>

<template>
  <ExamplePage>
    <PageSection :description="t('examples.palette.hint')">
      <ul class="flex flex-col gap-4">
        <li v-for="{ name, colors } in palettes" :key="name" class="items-center lg:flex">
          <span class="block w-28 shrink-0 text-muted-foreground max-lg:mb-1">{{ t(`setting.colors.${name}`) }}</span>
          <span class="grid flex-1 grid-cols-5 overflow-hidden rounded-lg md:grid-cols-10">
            <button
              v-for="(color, index) in colors"
              :key="color"
              type="button"
              class="group flex h-12 flex-col justify-center px-2 text-left text-xs focus-visible:-outline-offset-2"
              :style="{ backgroundColor: color, color: getContrastingColor(color) }"
              :aria-label="`${t(`setting.colors.${name}`)} ${index + 1} ${color}`"
              @click="copy(color)"
            >
              <span>{{ index + 1 }}</span>
              <span class="uppercase opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100">{{ color }}</span>
            </button>
          </span>
        </li>
      </ul>
    </PageSection>
  </ExamplePage>
</template>
